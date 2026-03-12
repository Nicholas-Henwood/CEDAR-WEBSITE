VERCEL PROMPT SUFFIX:

Requirements:

Next.js (App Router) + TypeScript component.
Tailwind + shadcn/ui only.
Export a single React component.
Must accept props for all text/content.
Include a data object with default values for preview.
No external libraries.
Use clean spacing, max-w containers, responsive.
No placeholder “lorem ipsum” — use realistic business copy.

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

CHATGPT PROMPT STRUCTURE:

prompt template:

Build a reusable marketing section component for a Next.js App Router project using Tailwind + shadcn/ui.
Component name: <Name> (exported)
Purpose: <Hero/Features/Testimonials/etc>
Layout requirements: <bullets>
Props: must be fully typed; all content must come from props; include sensible defaults in const <camelName>Defaults = { ... }
Constraints: no external libraries; no lorem ipsum; responsive; accessible; uses components/ui/* shadcn primitives where appropriate; no page-level metadata.
Output: return a single .tsx file content only.

rules:

Next.js App Router + TypeScript component

Tailwind classes only + shadcn/ui components (when relevant)

No external icon libs (use inline SVG or a tiny local Icon map)

Must export:
    ComponentName
    ComponentNameProps
    componentNameDefaults (a default data object for preview/testing)

Must follow your spacing system:

outer: py-16 md:py-24

container: mx-auto max-w-6xl px-4

All copy/content comes from props (no hard-coded business text)

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------