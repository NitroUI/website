import { showcaseCategories } from "./categories";

export const GITHUB_URL = "https://github.com/NitroBrain/NitroUI";

export const INSTALL_COMMAND = "npm install github:NitroBrain/NitroUI";

export const componentCount = showcaseCategories.reduce(
  (total, category) => total + category.items.length,
  0
);
