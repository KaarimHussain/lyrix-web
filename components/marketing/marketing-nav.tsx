"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Blocks,
  BookOpen,
} from "lucide-react";
import { Btn } from "@/components/landing/ui";
import { Button } from "@/components/ui/button";
import s from "./marketing-nav.module.css";

const features = [
  {
    name: "Visual Editor",
    slug: "visual-editor",
    image: "Visual-Editor",
    description: "A canvas for every idea.",
    tone: "blue",
  },
  {
    name: "Lyrix AI",
    slug: "lyrix-ai",
    image: "Lyrix-AI",
    description: "Your next creative companion.",
    tone: "purple",
  },
  {
    name: "Renderer",
    slug: "renderer",
    image: "Renderer",
    description: "Real components. Your control.",
    tone: "emerald",
  },
  {
    name: "Plugin Engine",
    slug: "plugin-engine",
    image: "Plugin-Engine",
    description: "Make room for more possibilities.",
    tone: "amber",
  },
  {
    name: "Team Sync",
    slug: "team-sync",
    image: "Team-Sync",
    description: "Different minds. One vision.",
    tone: "slate",
  },
  {
    name: "Studio",
    slug: "studio",
    description: "A home for everything you build.",
    tone: "rose",
  },
];

export default function MarketingNav() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null);
  const featureButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        setOpen(false);
        setMobile(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && (open || mobile)) {
        setOpen(false);
        setMobile(false);
        (mobile ? mobileButton : featureButton).current?.focus();
      }
    };
    const resize = () => {
      setOpen(false);
      setMobile(false);
    };
    const breakpoint = window.matchMedia("(max-width: 760px)");
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    breakpoint.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      breakpoint.removeEventListener("change", resize);
    };
  }, [open, mobile]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const close = () => {
    setOpen(false);
    setMobile(false);
  };
  return (
    <header
      className={`${s.header} ${scrolled || open || mobile ? s.scrolled : ""}`}
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) close();
      }}
    >
      <div className={s.bar}>
        <Link href="/" className={`${s.brand} ${scrolled ? s.tucked : ""}`} aria-label="Lyrix home" onClick={close}>
          <Image src="/images/Logo-Mark.svg" alt="" width={38} height={44} priority unoptimized />
          <span className={s.wordmark} aria-hidden>
            <span><Image src="/images/Logo-Wordmark.svg" alt="" width={88} height={44} priority unoptimized /></span>
          </span>
        </Link>
        <nav className={s.desktop} aria-label="Main navigation">
          <button
            ref={featureButton}
            className={s.trigger}
            aria-expanded={open}
            aria-controls="lyrix-feature-navigation"
            onClick={() => setOpen(!open)}
          >
            Features <ChevronDown size={14} />
          </button>
          <Link href="/plugins">Plugins</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>
        <div className={s.actions}>
          <span className={s.login}>
            <Btn href="/login" size="sm" tone="secondary">Login</Btn>
          </span>
          <Btn href="/register" size="sm">Register</Btn>
          <button
            ref={mobileButton}
            className={s.mobileToggle}
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            aria-controls="lyrix-mobile-navigation"
            onClick={() => {
              setMobile(!mobile);
              setOpen(false);
            }}
          >
            {mobile ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {(open || mobile) && (
        <div
          className={`${s.panel} ${mobile ? s.mobilePanel : s.desktopPanel}`}
          id={mobile ? "lyrix-mobile-navigation" : "lyrix-feature-navigation"}
        >
          {mobile && (
            <nav className={s.mobileLinks} aria-label="Mobile navigation">
              <Link href="/plugins" onClick={close}>
                <Blocks size={17} />
                Plugins
                <ArrowUpRight size={14} />
              </Link>
              <Link href="/docs" onClick={close}>
                <BookOpen size={17} />
                Docs
                <ArrowUpRight size={14} />
              </Link>
              <Link href="/pricing" onClick={close}>
                Pricing
                <ArrowUpRight size={14} />
              </Link>
            </nav>
          )}
          <div className={s.panelBody}>
            <nav className={s.featureArea} aria-label="Features">
              <div className={s.heading}>
                <span>THE LYRIX TOOLKIT</span>
                <span>Six ways to make it yours ↘</span>
              </div>
              <div className={s.featureGrid}>
                {features.map((feature) => (
                  <Link
                    className={s.feature}
                    key={feature.slug}
                    href={`/features/${feature.slug}`}
                    onClick={close}
                  >
                    <span className={`${s.thumbnail} ${s[feature.tone]}`}>
                      {feature.image ? (
                        <Image
                          src={`/images/navbar/${feature.image}.webp`}
                          alt=""
                          fill
                          sizes="56px"
                        />
                      ) : (
                        <Blocks size={27} />
                      )}
                    </span>
                    <span>
                      <strong>{feature.name}</strong>
                      <small>{feature.description}</small>
                    </span>
                    <ArrowUpRight className={s.itemArrow} size={15} />
                  </Link>
                ))}
              </div>
            </nav>
            <Link className={s.promo} href="/plugins" onClick={close}>
              <span className={s.promoLabel}>
                <Blocks size={13} /> THE ECOSYSTEM
              </span>
              <h3>Make more with plugins.</h3>
              <p>Explore the Lyrix plugin ecosystem.</p>
              <span className={s.promoCta}>
                Discover plugins <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
          <div className={s.panelFoot}>
            <span>Made for the way you build.</span>
            <Link href="/docs" onClick={close}>
              Find your starting point <ArrowRight size={14} />
            </Link>
          </div>
          {mobile && (
            <div className={s.mobileLogin}>
              <Button asChild variant="outline" size="sm">
                <Link href="/login" onClick={close}>
                  Login to your workspace <ArrowUpRight size={14} />
                </Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
