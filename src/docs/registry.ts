import type { MdxModule } from "./types";

const modules = import.meta.glob<MdxModule>("../content/components/*.mdx", {
  eager: true,
});

export interface ComponentDocEntry {
  id: string;
  module: MdxModule;
}

export const componentDocs: ComponentDocEntry[] = Object.entries(modules)
  .map(([path, module]) => ({
    id: path.split("/").pop()!.replace(/\.mdx$/, ""),
    module,
  }))
  .sort((a, b) => {
    const nameA = a.module.frontmatter.name.toLowerCase();
    const nameB = b.module.frontmatter.name.toLowerCase();
    return nameA.localeCompare(nameB);
  });
