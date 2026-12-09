import type { RouteObject } from "react-router-dom";

import { NotFound } from "@nitrobrain/ui";
import AppLayout from "../components/AppLayout";
import TemplatesLayout from "../components/TemplatesLayout";
import MdxPage from "../docs/MdxPage";
import { componentDocs } from "../docs/registry";
import { Landing, Overview, TemplateDetail, Templates } from "../pages";

const routes: RouteObject[] = [
  { path: "/", Component: Landing },
  {
    Component: TemplatesLayout,
    children: [
      { path: "templates", Component: Templates },
      { path: "templates/:templateId", Component: TemplateDetail },
    ],
  },
  {
    Component: AppLayout,
    children: [
      { path: "docs", Component: Overview },
      ...componentDocs.map(({ id, module }) => ({
        path: `components/${id}`,
        Component: () => (
          <MdxPage frontmatter={module.frontmatter} Content={module.default} />
        ),
      })),
    ],
  },
  { path: "*", Component: NotFound },
];

export default routes;
