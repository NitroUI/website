import { showcaseCategories } from "./categories";
import { templates } from "../templates/catalog";

export const GITHUB_URL = "https://github.com/NitroUI/NitroUI";

export const INSTALL_COMMAND = "npm install @nitrobrain/ui";

export const componentCount = showcaseCategories.reduce(
  (total, category) => total + category.items.length,
  0
);

export const templateCount = templates.length;
