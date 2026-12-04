# ui.nitrobrain.dev

Documentation site for [`@nitrobrain/ui`](https://github.com/NitroUI/NitroUI), built with React 19, Vite, React Router, Tailwind CSS, Shiki, and MDX.

The site pairs long-form documentation with live component playgrounds. Component prose lives in MDX, while the interactive demos stay in TypeScript so they can use hooks and local state.

## Getting started

```bash
npm install
npm run dev
```

The dev server prints the local URL (usually `http://localhost:5173`).

If you are working against a local checkout of the component library, link it before starting the dev server:

```bash
npm link ../NitroUI
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check with `tsc` and build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the project |

## Project structure

```text
src/
├── components/
│   ├── AppLayout.tsx        # Sidebar, theme switcher, and outlet
│   └── DemoSandbox.tsx      # Shared state host for interactive demos
├── config/
│   ├── categories.ts        # Sidebar sections and component order
│   ├── routes.tsx           # Routes, generated from the MDX registry
│   └── site.ts              # Package/install constants
├── content/
│   └── components/          # One MDX file per component page
├── docs/
│   ├── demos/               # Live TypeScript demos used by MDX pages
│   ├── MdxPage.tsx          # Shared documentation page chrome
│   ├── mdx-components.tsx   # Styled elements for MDX content
│   ├── registry.ts          # Eager MDX glob used by the router
│   └── types.ts             # Frontmatter and registry types
├── pages/
│   ├── Landing.tsx          # Marketing landing page
│   └── Overview.tsx         # Full component showcase at /docs
├── index.css
├── main.tsx
└── router.tsx
```

## How the MDX documentation works

Every file in `src/content/components` becomes a route at `/components/<filename>`. For example, `src/content/components/button.mdx` is served at `/components/button`.

Each MDX file starts with frontmatter:

```yaml
---
name: Button
description: Highly versatile button that supports fill styles, outlines, sizes, loading states, and disabled limits.
category: Inputs & Controls
importName: Button
props:
  - name: variant
    type: Variant
    default: "'primary'"
    description: Color variant theme mapping
code: |-
  import { Button } from "@nitrobrain/ui";
---
```

`MdxPage` renders the frontmatter as:

1. The page header (`InfoCard`)
2. The import snippet
3. The MDX body
4. A typed properties reference (`SimpleTable`)
5. The canonical usage example (`CodeSnippet`)

The MDX body owns the narrative documentation and the live example:

```mdx
import Demo from "../../docs/demos/buttons";

Button is the core action trigger for forms, panels, and workflows.

## Live example

<div className="rounded-2xl border border-line bg-inset p-6">
  <Demo />
</div>

## Use when

- the user should trigger an action
```

Markdown headings, lists, inline code, tables, and fenced code blocks are styled centrally in `src/docs/mdx-components.tsx`.

## Adding a component page

1. Move or write the interactive example in `src/docs/demos/<name>.tsx`.
   - Use `DemoSandbox` when the demo needs shared playground state.
   - Keep the default export as the demo component.
2. Create `src/content/components/<route-id>.mdx`.
   - Add the frontmatter fields described above.
   - Import the demo and render it in a `## Live example` section.
   - Add usage, accessibility, and behavior notes.
3. Add the component to the relevant section in `src/config/categories.ts`.
4. Run `npm run build` to verify the MDX frontmatter, types, and route.

The sidebar and routes are generated from `categories.ts` and the MDX registry, so no manual route entry is required.

## Notes

- Tailwind scans `src/**/*.{js,ts,jsx,tsx,mdx}`, so classes used in MDX are included in the build.
- `vite.config.ts` registers `@mdx-js/rollup` plus `remark-frontmatter` and `remark-mdx-frontmatter`.
- The `/docs` route renders the full component showcase. Individual component pages live under `/components/*`.
