export type DocPage = {
  title: string;
  group: string;
  description: string;
  sections: { heading: string; body: string; code?: string; lang?: string }[];
};

// The order here is the order of the sidebar and the previous/next links.
// Describe only what works: Cloud facts come from lyrix-cloud, self-hosted facts from lyrix-starter.
export const docs: Record<string, DocPage> = {
  introduction: {
    title: "Introduction",
    group: "Getting started",
    description: "Lyrix is a visual website builder and CMS for Next.js, with an AI assistant built in.",
    sections: [
      { heading: "What you can do with it", body: "Build pages by dragging widgets onto a canvas, save sections as reusable blocks, and set your fonts and colors once for the whole site. Pages are stored as structured data and turned into real React on the server, not shown in an iframe." },
      { heading: "Lyrix Cloud", body: "The hosted version at app.uselyrix.com. It includes the dashboard, visual editor, version history, theme editor, forms, SEO tools, image library, Lyrix AI and the Plugin Hub. There is a free plan. It also hosts your published sites." },
      { heading: "Self-hosted Lyrix", body: "An open-source Next.js starter with a smaller version of the editor. Pages and blocks are files in your own project. It doesn't include Lyrix AI, plugins, forms or version history yet." },
    ],
  },
  "cloud-start": {
    title: "Create your first site",
    group: "Lyrix Cloud",
    description: "From a new account to your first live site.",
    sections: [
      { heading: "1. Create an account", body: "Go to app.uselyrix.com and register with Google or your email address. If you use email, we send a 6-digit code to confirm it." },
      { heading: "2. Add a site", body: "In the dashboard, choose New site and give it a name. Each site has its own pages, theme, forms and settings. The free plan includes one site; Pro lets you add more." },
      { heading: "3. Edit a page", body: "Open Pages, pick a page and choose Edit. Drag widgets from the left panel onto the canvas, then click any element to change its content and style." },
      { heading: "4. Publish the page", body: "Changes are kept as a draft until you publish the page. Visitors only ever see the published version." },
      { heading: "5. Put the site online", body: "On the site's overview, turn on Published. The site gets its own address, like your-site.uselyrix.com, and opens for everyone after about a minute. You can change the address in Settings. Turn Published off to take the site down. With Pro you can use a domain you already own: open the site's Settings, type it under Your own domain, and add the two DNS records it shows where you bought the domain. Lyrix sets up HTTPS once they work." },
    ],
  },
  "cloud-editor": {
    title: "The visual editor",
    group: "Lyrix Cloud",
    description: "Widgets, blocks, screen sizes and version history.",
    sections: [
      { heading: "Widgets", body: "There are 32, from headings, images and buttons to navbars, forms, galleries, carousels and pricing tables. Containers hold other widgets, so you can build columns and grids." },
      { heading: "Blocks", body: "A block is a section you reuse, such as a header or footer. Edit the block once and every page using it updates." },
      { heading: "Screen sizes", body: "Switch between desktop, tablet and mobile to check the page and change settings for one screen size only." },
      { heading: "Version history", body: "Lyrix keeps earlier versions of each page. Open the history, look at one and restore it if you need it." },
      { heading: "Shortcuts", body: "The most useful ones:", code: "Ctrl+S  Save draft\nCtrl+Z  Undo\nCtrl+Y  Redo\nCtrl+C  Copy\nCtrl+X  Cut\nCtrl+V  Paste\nCtrl+D  Duplicate\nCtrl+K  Command palette", lang: "keys" },
    ],
  },
  "cloud-ai": {
    title: "Lyrix AI and credits",
    group: "Lyrix Cloud",
    description: "Build and edit pages by describing what you want.",
    sections: [
      { heading: "The AI page", body: "Open Lyrix AI in a site and describe the page or change you want. It works with that site's own widgets, blocks, images and theme, and shows its plan as it goes. Always check the result before you publish." },
      { heading: "Ask AI", body: "Select an element in the editor and use Ask AI to rewrite, shorten or redesign just that part." },
      { heading: "Credits", body: "Each request uses credits, and bigger jobs use more. Your plan's credits refill at the start of each month and don't carry over. Extra credits you buy are used after them and don't expire while your account is open. See the Pricing page for the current amounts." },
    ],
  },
  "cloud-tools": {
    title: "Theme, forms and SEO",
    group: "Lyrix Cloud",
    description: "The tools that apply to your whole site.",
    sections: [
      { heading: "Theme", body: "Choose colors, fonts, spacing, corners and button styles in one place. Every page of the site follows them." },
      { heading: "Forms", body: "Add the Form widget to a page and choose its fields. Messages appear on the site's Forms page, and we email you when one arrives." },
      { heading: "SEO", body: "The SEO page scores each page and lists what to fix. Edit titles, descriptions and share images, or let Lyrix AI write them, and preview the result in Google and social posts." },
      { heading: "Images", body: "Uploads can be up to 10 MB each. Lyrix makes smaller copies so pages load faster on phones." },
    ],
  },
  "cloud-billing": {
    title: "Plans and billing",
    group: "Lyrix Cloud",
    description: "Upgrade, buy credits, cancel or ask for a refund.",
    sections: [
      { heading: "Upgrade or buy credits", body: "Open Settings in the dashboard. You can move to Pro, billed monthly or yearly, or buy extra AI credits once. Paddle, our Merchant of Record, handles the payment and emails your receipt." },
      { heading: "Cancel", body: "Choose Manage billing in Settings. You keep Pro until the end of the period you paid for, and your sites are not deleted." },
      { heading: "Refunds", body: "You can ask for a refund within 14 days of a payment. The Refund Policy explains how it works for subscriptions and for credits." },
    ],
  },
  installation: {
    title: "Install the starter",
    group: "Self-hosted",
    description: "Create a Next.js project with the Lyrix editor and renderer inside.",
    sections: [
      { heading: "Create a project", body: "You need Node.js 20.9 or newer. This command downloads the open-source starter into a new folder and installs its packages.", code: "npx create-lyrix-app my-project\ncd my-project\nnpm run dev", lang: "bash" },
      { heading: "Set the session secret", body: "The editor at /lx-admin signs its login cookie with this value. Put a random text of at least 32 characters in .env.local and restart the server.", code: "LX_ADMIN_SESSION_SECRET=your-long-random-text", lang: "bash" },
      { heading: "Sign in to the editor", body: "Create a site on Lyrix Cloud (the free plan is enough) and open its Settings. Under Self-hosted editor you find the project ID and set a password. Then open /lx-admin in your own project and sign in with both. Your pages stay in your project; Lyrix Cloud only checks the sign-in." },
      { heading: "Projects made before December 27, 2026", body: "Older projects still check the sign-in at an address that no longer works. Replace everything in static/data.ts with this line and restart the server.", code: "export const LYRIX_SERVER_URL = \"https://app.uselyrix.com\";", lang: "ts" },
    ],
  },
  pages: {
    title: "Pages and files",
    group: "Self-hosted",
    description: "Where a self-hosted project keeps its pages, blocks and theme.",
    sections: [
      { heading: "Folder structure", body: "Each page is a normal Next.js route with a JSON file next to it.", code: "app/\n  page.tsx            home route\n  lyrix-page.json     home content\n  about-us/\n    page.tsx          created by the editor\n    lyrix-page.json   written when you publish\n  lyrix-theme.css     your site's colors and fonts\nlx-components/        reusable blocks", lang: "text" },
      { heading: "The page file", body: "A page has a title, a path and a list of elements. Each element has an id, a type and its settings.", code: `{
  "version": 1,
  "title": "Home",
  "path": "/",
  "elements": [
    {
      "id": "hero-1",
      "type": "hero",
      "props": { "title": "Build pages visually" }
    }
  ]
}`, lang: "json" },
      { heading: "Addresses you can't use", body: "The page addresses api, lx-admin, _next, static and public are reserved." },
    ],
  },
  rendering: {
    title: "How pages are rendered",
    group: "Self-hosted",
    description: "From a JSON file to React on the server.",
    sections: [
      { heading: "The route file", body: "The page's route loads its JSON and passes it to LyrixRenderer, a server component in your project. There is no iframe and no separate content server.", code: `import { LyrixRenderer } from "@/components/lyrix/lyrix-renderer";
import { LyrixPageService } from "@/lib/lyrix-page-service";

export default async function AboutUsPage() {
  const pageService = new LyrixPageService();
  const document = await pageService.getPageDocument("/about-us");

  return <LyrixRenderer document={document} />;
}`, lang: "tsx" },
      { heading: "Make it yours", body: "The renderer is part of your project, in components/lyrix/lyrix-renderer.tsx. You can read it, change how a widget looks, or add to it." },
    ],
  },
  "plugins-overview": {
    title: "How plugins work",
    group: "Plugins",
    description: "Extend the editor, the renderer and Lyrix AI with one TypeScript file. On Lyrix Cloud.",
    sections: [
      { heading: "One file", body: "A plugin is one TypeScript file that exports a name, a version and a setup function. Inside setup it registers what it adds through the lyrix object." },
      { heading: "What a plugin can add", body: "Blocks editors can drop on any page (addBlock), commands in the editor's command palette (addCommand), field types for block settings (addField), tools Lyrix AI can call (addAiTool), HTML changes after rendering (transformRender), and hooks that run when a page is saved, published or rendered (on)." },
    ],
  },
  "plugins-create": {
    title: "Create a plugin",
    group: "Plugins",
    description: "A small, complete example.",
    sections: [
      { heading: "Basic structure", body: "Lyrix reads the types from @lyrix/plugin when you upload the file. It is the only import allowed, and it isn't an npm package, so your own code editor may underline it.", code: `// hello-badge.ts
import type { LyrixPlugin } from "@lyrix/plugin";

export default {
  name: "hello-badge",
  version: "1.0.0",
  setup(lyrix) {
    lyrix.addBlock({
      type: "badge",
      label: "Hello badge",
      fields: {
        text: { type: "text", label: "Text", default: "Hello" },
      },
      render(props) {
        return \`<span class="badge">\${props.text}</span>\`;
      },
    });
  },
} satisfies LyrixPlugin;`, lang: "ts" },
    ],
  },
  "plugins-publish": {
    title: "Publish a plugin",
    group: "Plugins",
    description: "Share your plugin through the Lyrix Plugin Hub.",
    sections: [
      { heading: "Upload", body: "In Lyrix Cloud, open Plugins and upload your .ts file. Names use lowercase letters, digits and dashes. A published version never changes, so raise the version number for every update." },
      { heading: "Review", body: "Every upload is checked for unsafe code (no eval, no Node APIs, no hidden or minified code; network access only to domains you declare) and reviewed by AI. The Lyrix team approves each version before it runs on Lyrix Cloud, where plugins run in an isolated sandbox." },
    ],
  },
};

export const docSlugs = Object.keys(docs);
