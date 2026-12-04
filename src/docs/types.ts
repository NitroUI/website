import type React from "react";

export interface ComponentPropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
  [key: string]: React.ReactNode;
}

export interface DocsFrontmatter {
  name: string;
  description: string;
  category?: string;
  importName?: string;
  props?: ComponentPropDoc[];
  code?: string;
}

export interface MdxModule {
  default: React.ComponentType<{
    components?: Record<string, React.ElementType>;
  }>;
  frontmatter: DocsFrontmatter;
}
