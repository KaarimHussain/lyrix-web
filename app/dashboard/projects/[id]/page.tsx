"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import {
  ArrowLeft,
  Blocks,
  CalendarDays,
  CheckCircle2,
  Edit3,
  FileJson,
  Globe,
  KeyRound,
  Loader2,
  PencilRuler,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useNotification } from "@/components/providers/notification-provider";
import LyrixInput from "@/components/LyrixInput";

type ProjectDetail = {
  _id: string;
  lxProjectId: string;
  lxAdminCredentialsCreatedAt?: string | null;
  name: string;
  slug: string;
  type: "website" | "landing" | "docs" | "app";
  environment: "development" | "staging" | "production";
  status: "draft" | "live";
  url?: string | null;
  enableVersioning: boolean;
  enableTeamCollab: boolean;
  blocksCount: number;
  pagesCount: number;
  createdAt: string;
  updatedAt: string;
};

export default function ProjectDetailsPage() {
  const { data: session, status } = useSession();
  const { notify } = useNotification();
  const params = useParams<{ id: string }>();
  const projectId = params?.id;

  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "credentials">("overview");
  const [currentLxAdminPassword, setCurrentLxAdminPassword] = useState("");
  const [lxAdminPassword, setLxAdminPassword] = useState("");
  const [lxAdminConfirmPassword, setLxAdminConfirmPassword] = useState("");
  const [credentialErrors, setCredentialErrors] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [savingCredentials, setSavingCredentials] = useState(false);

  const user = {
    name: session?.user?.name || "User",
    email: session?.user?.email || "",
    plan: "Community",
    avatar: session?.user?.name
      ? session.user.name
          .split(" ")
          .map((part: string) => part[0])
          .join("")
          .toUpperCase()
      : "U",
  };

  const fetchProject = useCallback(
    async (showToastOnError = false) => {
      if (!projectId) return;

      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/projects/${projectId}`, {
          method: "GET",
          cache: "no-store",
        });

        let payload: { project?: ProjectDetail; error?: string } = {};
        try {
          payload = await response.json();
        } catch {
          payload = {};
        }

        if (!response.ok) {
          const message = payload.error || "Failed to load project details.";
          setError(message);
          if (showToastOnError) {
            notify({
              type: "error",
              title: "Could not load project",
              description: message,
            });
          }
          return;
        }

        setProject(payload.project || null);
      } catch {
        const message =
          "Network error while loading this project. Check your connection and try again.";
        setError(message);
        if (showToastOnError) {
          notify({
            type: "error",
            title: "Connection issue",
            description: message,
          });
        }
      } finally {
        setLoading(false);
      }
    },
    [notify, projectId]
  );

  useEffect(() => {
    void fetchProject(false);
  }, [fetchProject]);

  const createdLabel = useMemo(() => {
    if (!project?.createdAt) return "-";
    return new Date(project.createdAt).toLocaleString();
  }, [project?.createdAt]);

  const updatedLabel = useMemo(() => {
    if (!project?.updatedAt) return "-";
    return new Date(project.updatedAt).toLocaleString();
  }, [project?.updatedAt]);

  const credentialsCreatedLabel = useMemo(() => {
    if (!project?.lxAdminCredentialsCreatedAt) return null;
    return new Date(project.lxAdminCredentialsCreatedAt).toLocaleString();
  }, [project?.lxAdminCredentialsCreatedAt]);

  const handleSaveCredentials = async () => {
    if (!project || savingCredentials) return;
    const nextErrors = {
      current: "",
      next: "",
      confirm: "",
    };

    if (credentialsCreatedLabel && currentLxAdminPassword.length === 0) {
      nextErrors.current = "Enter the current password before changing it.";
    }
    if (lxAdminPassword.length < 8) {
      nextErrors.next = "Use at least 8 characters.";
    }

    if (lxAdminPassword !== lxAdminConfirmPassword) {
      nextErrors.confirm = "Confirm the same password.";
    }

    if (credentialsCreatedLabel && currentLxAdminPassword === lxAdminPassword) {
      nextErrors.next = "New password must be different from the current password.";
    }

    setCredentialErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    setSavingCredentials(true);
    try {
      const response = await fetch(`/api/projects/${project._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentLxAdminPassword,
          lxAdminPassword,
        }),
      });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        notify({
          type: "error",
          title: "Could not save credentials",
          description: payload.error || "Please try again.",
        });
        return;
      }

      notify({
        type: "success",
        title: "Credentials saved",
        description: "Use this Lyrix project ID with the password you just created.",
      });
      setCurrentLxAdminPassword("");
      setLxAdminPassword("");
      setLxAdminConfirmPassword("");
      setCredentialErrors({ current: "", next: "", confirm: "" });
      void fetchProject(false);
    } catch {
      notify({
        type: "error",
        title: "Connection issue",
        description: "We couldn't save the Lyrix Admin credentials. Please try again.",
      });
    } finally {
      setSavingCredentials(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" role="status" aria-live="polite">
        <Loader2 className="w-8 h-8 animate-spin text-primary" aria-hidden="true" />
        <span className="sr-only">Loading project</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <DashboardSidebar user={user} />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 border-b border-border bg-background/90 backdrop-blur-md">
          <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link href="/dashboard">
                <Button variant="outline" size="sm" className="h-8 gap-1.5">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Dashboard
                </Button>
              </Link>
              <h1 className="text-sm font-semibold">Project Details</h1>
            </div>
            <Link href={`/dashboard/projects/${projectId}/edit`}>
              <Button size="sm" className="h-8 gap-1.5">
                <Edit3 className="w-3.5 h-3.5" />
                Edit Project
              </Button>
            </Link>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {loading ? (
            <div className="rounded-2xl border border-border bg-card p-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading project details...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
              <p className="text-sm font-semibold text-destructive">Could not load project</p>
              <p className="text-xs text-destructive/85 mt-1">{error}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 h-8 gap-1.5"
                onClick={() => {
                  void fetchProject(true);
                }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry
              </Button>
            </div>
          ) : !project ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center">
              <p className="text-sm font-semibold">Project not found</p>
            </div>
          ) : (
            <div className="space-y-5">
              <section className="rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">{project.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground font-mono">/{project.slug}</p>
                  </div>
                  <span
                    className={`w-fit rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest font-mono ${
                      project.status === "live"
                        ? "border-primary/20 bg-primary/10 text-primary"
                        : "border-border bg-muted text-muted-foreground"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="mt-6 inline-flex rounded-xl border border-border bg-background p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("overview")}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      activeTab === "overview"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("credentials")}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      activeTab === "credentials"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Admin Credentials
                  </button>
                </div>
              </section>

              {activeTab === "overview" ? (
                <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-6">
                  <section className="rounded-2xl border border-border bg-card p-6 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InfoRow icon={Globe} label="Type" value={project.type} />
                      <InfoRow icon={ShieldCheck} label="Environment" value={project.environment} />
                      <InfoRow icon={Blocks} label="Blocks" value={String(project.blocksCount)} />
                      <InfoRow icon={FileJson} label="Pages" value={String(project.pagesCount)} />
                      <InfoRow icon={CalendarDays} label="Created" value={createdLabel} />
                      <InfoRow icon={CalendarDays} label="Updated" value={updatedLabel} />
                    </div>

                    <section className="rounded-xl border border-border bg-background/70 p-4">
                      <h3 className="text-sm font-semibold">Project Summary</h3>
                      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                          Internal ID: <span className="font-mono text-foreground">{project._id}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                          Project route slug: <span className="font-mono text-foreground">{project.slug}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                          Lyrix project ID: <span className="font-mono text-foreground">{project.lxProjectId}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                          Current environment is <span className="font-semibold text-foreground">{project.environment}</span>
                        </li>
                      </ul>
                    </section>
                  </section>

                  <aside className="space-y-4">
                    <section className="rounded-2xl border border-border bg-card p-5">
                      <h3 className="text-sm font-semibold">Feature Flags</h3>
                      <div className="mt-4 space-y-2 text-sm">
                        <FlagRow label="Version history" enabled={project.enableVersioning} />
                        <FlagRow label="Team collaboration" enabled={project.enableTeamCollab} icon={Users} />
                      </div>
                      <div className="mt-5 border-t border-border pt-4">
                        <p className="text-xs text-muted-foreground">
                          Project URL: <span className="font-mono text-foreground">{project.url?.trim() || "-"}</span>
                        </p>
                      </div>
                    </section>

                    <section className="rounded-2xl border border-border bg-card p-5">
                      <h3 className="text-sm font-semibold">Quick Actions</h3>
                      <div className="mt-3 space-y-2">
                        <Link href={`/dashboard/projects/${project._id}/edit`} className="block">
                          <Button variant="outline" className="w-full justify-start gap-2">
                            <Edit3 className="h-4 w-4" />
                            Edit Configuration
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          className="w-full justify-start gap-2"
                          onClick={() => {
                            const nextStatus = project.status === "live" ? "draft" : "live";
                            notify({
                              type: "info",
                              title: "Status action available",
                              description: `Use the dashboard card menu to move this project to ${nextStatus}.`,
                            });
                          }}
                        >
                          <PencilRuler className="h-4 w-4" />
                          Toggle Status
                        </Button>
                      </div>
                    </section>
                  </aside>
                </div>
              ) : (
                <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
                        <KeyRound className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">Lyrix Admin Credentials</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          This login connects your generated Lyrix starter site back to this dashboard project.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-border bg-muted/20 p-4">
                      <h4 className="text-sm font-semibold">How this is used</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        When you open <span className="font-mono text-foreground">/lx-admin</span> inside your Lyrix starter app, it will ask for the Lyrix Project ID below and this admin password. The starter sends those credentials to Lyrix Web, verifies them against this project, and then opens the local editor for this site.
                      </p>
                      <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                        <div className="rounded-lg border border-border bg-background px-3 py-2">
                          <span className="font-mono text-foreground">1.</span> Copy the project ID
                        </div>
                        <div className="rounded-lg border border-border bg-background px-3 py-2">
                          <span className="font-mono text-foreground">2.</span> Use it at /lx-admin
                        </div>
                        <div className="rounded-lg border border-border bg-background px-3 py-2">
                          <span className="font-mono text-foreground">3.</span> Enter the password
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 rounded-xl border border-primary/20 bg-primary/10 px-4 py-3">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                        Lyrix Project ID
                      </p>
                      <p className="mt-1 font-mono text-lg font-semibold">{project.lxProjectId}</p>
                    </div>

                    <div className="mt-6 grid gap-4">
                      {credentialsCreatedLabel ? (
                        <LyrixInput
                          variant="password"
                          label="Current Password"
                          value={currentLxAdminPassword}
                          onChange={(event) => {
                            setCurrentLxAdminPassword(event.target.value);
                            setCredentialErrors((prev) => ({ ...prev, current: "" }));
                          }}
                          error={credentialErrors.current}
                          hint="Required because this project already has an admin password."
                        />
                      ) : null}

                      <LyrixInput
                        variant="password"
                        label={credentialsCreatedLabel ? "New Password" : "Admin Password"}
                        value={lxAdminPassword}
                        onChange={(event) => {
                          setLxAdminPassword(event.target.value);
                          setCredentialErrors((prev) => ({ ...prev, next: "" }));
                        }}
                        error={credentialErrors.next}
                        hint={
                          credentialsCreatedLabel
                            ? "Choose a new password for the starter /lx-admin login."
                            : "Create the password that will be used with this project ID in the starter /lx-admin login."
                        }
                      />

                      <LyrixInput
                        variant="password"
                        label="Confirm Password"
                        value={lxAdminConfirmPassword}
                        onChange={(event) => {
                          setLxAdminConfirmPassword(event.target.value);
                          setCredentialErrors((prev) => ({ ...prev, confirm: "" }));
                        }}
                        error={credentialErrors.confirm}
                      />

                      <Button
                        className="w-fit gap-2"
                        disabled={savingCredentials}
                        onClick={handleSaveCredentials}
                      >
                        {savingCredentials ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Saving...
                          </>
                        ) : credentialsCreatedLabel ? (
                          "Update Credentials"
                        ) : (
                          "Save Credentials"
                        )}
                      </Button>
                    </div>
                  </div>

                  <aside className="rounded-2xl border border-border bg-card p-5 h-fit">
                    <h3 className="text-sm font-semibold">Credential Status</h3>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {credentialsCreatedLabel
                        ? `Credentials created ${credentialsCreatedLabel}.`
                        : "No Lyrix Admin password has been created for this project yet."}
                    </p>
                  </aside>
                </section>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background/60 px-3 py-2.5">
      <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="mt-1 flex items-center gap-2">
        <Icon className="w-3.5 h-3.5 text-muted-foreground" />
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function FlagRow({
  label,
  enabled,
  icon: Icon,
}: {
  label: string;
  enabled: boolean;
  icon?: React.ElementType;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2">
      <div className="flex items-center gap-2">
        {Icon ? <Icon className="h-3.5 w-3.5 text-muted-foreground" /> : null}
        <span>{label}</span>
      </div>
      <span
        className={`rounded-full border px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${
          enabled
            ? "border-primary/20 bg-primary/10 text-primary"
            : "border-border bg-muted text-muted-foreground"
        }`}
      >
        {enabled ? "Enabled" : "Disabled"}
      </span>
    </div>
  );
}
