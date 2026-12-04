import { showcaseCategories } from "./categories";

export const GITHUB_URL = "https://github.com/NitroUI/NitroUI";

export const INSTALL_COMMAND = "npm install @nitrobrain/ui";

export const componentCount = showcaseCategories.reduce(
  (total, category) => total + category.items.length,
  0
);
