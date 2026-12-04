declare module "*.mdx" {
  import type { ComponentType, ElementType } from "react";

  export const frontmatter: Record<string, unknown>;
  const MDXContent: ComponentType<{
    components?: Record<string, ElementType>;
  }>;
  export default MDXContent;
}
