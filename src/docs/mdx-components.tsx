import React from "react";

/**
 * Tailwind-styled replacements for the elements emitted by MDX. Keeping the
 * mapping here means documentation files stay plain Markdown/MDX and do not
 * need to repeat layout classes on every heading or list.
 */
export const mdxComponents: Record<string, React.ElementType> = {
  h1: (props) => (
    <h1
      {...props}
      className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight text-fg first:mt-0"
    />
  ),
  h2: (props) => (
    <h2
      {...props}
      className="mt-10 scroll-mt-24 border-b border-line pb-2 text-xl font-semibold tracking-tight text-fg first:mt-0"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="mt-6 scroll-mt-24 text-base font-semibold tracking-tight text-fg"
    />
  ),
  h4: (props) => (
    <h4
      {...props}
      className="mt-5 scroll-mt-24 text-sm font-semibold tracking-tight text-fg"
    />
  ),
  p: (props) => (
    <p {...props} className="mt-4 text-sm leading-7 text-fg-muted" />
  ),
  div: ({ className, ...props }) => (
    <div
      {...props}
      className={`mt-6 ${className ?? ""}`.trim()}
    />
  ),
  ul: (props) => (
    <ul
      {...props}
      className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-7 text-fg-muted marker:text-fg-faint"
    />
  ),
  ol: (props) => (
    <ol
      {...props}
      className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-7 text-fg-muted marker:text-fg-faint"
    />
  ),
  li: (props) => <li {...props} className="pl-1" />,
  strong: (props) => <strong {...props} className="font-semibold text-fg" />,
  a: (props) => (
    <a
      {...props}
      className="font-medium text-primary underline decoration-primary/30 underline-offset-2 transition-colors hover:decoration-primary"
    />
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="mt-4 border-l-2 border-primary/40 pl-4 text-sm italic leading-7 text-fg-muted"
    />
  ),
  hr: (props) => <hr {...props} className="my-8 border-line" />,
  pre: (props) => (
    <pre
      {...props}
      className="mt-4 overflow-x-auto rounded-xl border border-line bg-inset p-4 text-xs leading-6 text-fg shadow-highlight"
    />
  ),
  code: ({ className, children, ...props }) => {
    const isBlock =
      typeof className === "string" && className.startsWith("language-");

    if (isBlock) {
      return (
        <code
          {...props}
          className={`font-mono text-xs ${className ?? ""}`.trim()}
        >
          {children}
        </code>
      );
    }

    return (
      <code
        {...props}
        className="rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-[0.85em] text-fg"
      >
        {children}
      </code>
    );
  },
  table: (props) => (
    <div className="mt-4 overflow-x-auto rounded-xl border border-line">
      <table {...props} className="w-full border-collapse text-left text-sm" />
    </div>
  ),
  thead: (props) => <thead {...props} className="bg-inset text-fg" />,
  tbody: (props) => <tbody {...props} className="divide-y divide-line" />,
  tr: (props) => <tr {...props} className="border-b border-line last:border-0" />,
  th: (props) => (
    <th
      {...props}
      className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-fg-muted"
    />
  ),
  td: (props) => <td {...props} className="px-3 py-2 text-fg-muted" />,
};
