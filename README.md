# Client Starter Template

A production-ready marketing site foundation built for rapid multi-client delivery using:

* **Next.js (App Router) + TypeScript**
* **Tailwind CSS**
* **shadcn/ui**
* **Vercel deployment**

This template eliminates repetitive setup and design decisions, allowing client sites to be assembled quickly from reusable section components.

---

## 🚀 Purpose

This repository exists to:

* Standardize frontend architecture across all client projects
* Separate content from UI
* Enable section-based generation using v0
* Reduce build time per site
* Support future integration with internal SaaS modules (CRM, Booking, etc.)

This is not a demo project.
This is a reusable production foundation.

---

## 🧱 Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* shadcn/ui
* Vercel (deployment target)

### Why this stack?

* SEO-ready
* Modern routing structure
* Scalable component architecture
* Minimal CSS complexity
* Compatible with AI-driven UI generation workflows

---

## 📂 Project Structure

```bash
app/
  (marketing)/
    page.tsx
    about/page.tsx
    services/page.tsx
    pricing/page.tsx
    contact/page.tsx

  (legal)/
    privacy/page.tsx
    terms/page.tsx

components/
  layout/
    Navbar.tsx
    Footer.tsx

  sections/
    hero/
    services/
    testimonials/
    pricing/
    faq/
    cta/

  ui/                 # shadcn components

lib/
  brand.ts            # Branding configuration
  content.ts          # Client-specific content
  seo.ts              # Metadata helpers
  utils.ts

config/
  site.ts

public/
  logo.svg
  og-image.png
```

---

## 🏗 Core Architecture Principles

### 1️⃣ Section-Based Design

All UI is built as reusable sections inside:

```
components/sections/
```

Examples:

* `HeroA`
* `ServicesGridA`
* `TestimonialsA`
* `FAQAccordionA`
* `ContactFormA`

Each section:

* Is self-contained
* Uses shadcn/ui components
* Uses Tailwind only
* Avoids hardcoded brand values

---

### 2️⃣ Content Separation

All client-specific copy lives in:

```
lib/content.ts
```

Example:

```ts
export const content = {
  hero: {
    title: "Headline",
    subtitle: "Subtext",
    primaryCta: "Book Now"
  }
}
```

Sections consume content instead of hardcoding text.

This allows:

* Easy content changes
* Reuse of section components
* Faster iteration

---

### 3️⃣ Branding System

Brand configuration lives in:

```
lib/brand.ts
```

Example:

```ts
export const brand = {
  name: "Client Name",
  primary: "hsl(222 47% 11%)",
  accent: "hsl(217 91% 60%)",
  radius: "0.75rem",
}
```

Global CSS variables are defined in `globals.css`.

Changing brand values updates the entire site identity.

---

## 🔁 Workflow for New Client

### 1️⃣ Create New Project

Use GitHub template or clone:

```bash
git clone <template-repo> client-name
cd client-name
npm install
npm run dev
```

---

### 2️⃣ Update Branding

* Update `lib/brand.ts`
* Replace logo in `/public`
* Update metadata in `app/layout.tsx`

---

### 3️⃣ Populate Content

Update `lib/content.ts` with client data.

No UI edits required for basic copy updates.

---

### 4️⃣ Generate New Sections (if needed)

Use v0 section-by-section.

**Guidelines:**

* Never generate entire pages
* Always generate one component at a time
* Use shadcn/ui
* Keep spacing consistent
* Export a single component per file

Paste output into:

```
components/sections/
```

Refactor immediately to remove hardcoded content.

---

### 5️⃣ Assemble Pages

Example:

```tsx
import { HeroA } from "@/components/sections/HeroA"
import { ServicesGridA } from "@/components/sections/ServicesGridA"

export default function Home() {
  return (
    <>
      <HeroA />
      <ServicesGridA />
    </>
  )
}
```

Pages are composed like Lego blocks.

---

### 6️⃣ Deploy

Push to GitHub and deploy via Vercel.

---

## 🎨 Design Constraints

* Tailwind only (no custom CSS files)
* No inline magic spacing values
* Use consistent containers:

```tsx
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
```

* No unnecessary absolute positioning
* No flashy gradients unless explicitly required

---

## 🔌 Optional Integrations

This template is built to support:

* Booking embeds
* CRM login links
* Lead capture integrations
* Analytics
* Email sending (Resend / SMTP)
* Future SaaS module integration

---

## 📈 Long-Term Vision

After building multiple sites with this template:

* 80% of new builds reuse existing sections
* Only new section variants require generation
* Build time per client drops significantly
* UI becomes assembly, not design

This template is the foundation for scalable frontend delivery.

---

## 📜 License

Internal use only.
Modify and extend as needed for client projects.

---
