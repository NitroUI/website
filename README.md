# ui.nitrobrain.dev

Documentation site for [`@nitrobrain/ui`](https://github.com/NitroUI/NitroUI), built with React 19, Vite, React Router, Tailwind CSS, Shiki, and MDX.

The site pairs long-form documentation with live component playgrounds. Component prose lives in MDX, while the interactive demos stay in TypeScript so they can use hooks and local state. A separate templates gallery shows larger composed layouts with a live preview and starter code for each one.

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
│   ├── DemoSandbox.tsx      # Shared state host for interactive demos
│   └── TemplatesLayout.tsx  # Standalone header for the templates area
├── config/
│   ├── categories.ts        # Sidebar sections and component order
│   ├── navigation.ts        # Shared marketing/docs navigation items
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
│   ├── Overview.tsx         # Full component showcase at /docs
│   ├── TemplateDetail.tsx   # Live preview and starter code at /templates/:id
│   └── Templates.tsx        # Template gallery at /templates
├── templates/
│   ├── catalog.ts           # Template metadata, categories, and tags
│   ├── registry.ts          # Maps catalog entries to preview components
│   ├── shared.tsx           # Preview helpers and shared template primitives
│   └── previews/            # Live template compositions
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

## Templates gallery

The templates gallery is a standalone area of the site, separate from the documentation shell.

- `/templates` shows searchable, category-filtered cards for every template.
- `/templates/:id` shows the live template, its starter code, and the NitroUI components it uses.
- `TemplatesLayout` provides the small shared header for both routes without reusing the marketing landing page.

Each template is assembled from real NitroUI components, not screenshots. The live previews support a `compact` prop so the same composition can adapt to narrow containers.

```text
src/templates/
├── catalog.ts        # id, name, description, category, tags, components
├── registry.ts       # catalog entry -> preview component
├── shared.tsx        # preview helpers (preview props, stat tiles, charts)
├── snippets.ts       # starter code shown on the detail page
├── utils.ts          # class-name helper
└── previews/
    ├── application/  # messages, notifications, onboarding, settings, team-members, user-profile
    ├── commerce/     # checkout, invoice
    ├── dashboard/    # customers-table
    ├── forms/        # contact-form, reset-password, sign-in, sign-up
    └── marketing/    # blog-site, help-center, pricing
```

### Adding a template

1. Create or extend a preview component in `src/templates/previews/`.
   - Accept `TemplatePreviewProps` and use `compact` for card-sized layouts.
   - Compose only documented `@nitrobrain/ui` components.
2. Add the template metadata to `src/templates/catalog.ts`.
   - Use one of the existing `TemplateCategory` values or add a new category.
3. Register the preview component in `src/templates/registry.ts`.
4. Add a starter snippet for the template id in `src/templates/snippets.ts`.
5. Run `npm run build` to verify the route, preview, and code panel.

The current gallery ships sixteen templates across dashboard, forms, application, marketing, and commerce categories.

## Notes

- Tailwind scans `src/**/*.{js,ts,jsx,tsx,mdx}`, so classes used in MDX and template previews are included in the build.
- `vite.config.ts` registers `@mdx-js/rollup` plus `remark-frontmatter` and `remark-mdx-frontmatter`.
- The `/docs` route renders the full component showcase. Individual component pages live under `/components/*`.
- Template previews should be composed from library components so they stay accurate as the design system evolves.
