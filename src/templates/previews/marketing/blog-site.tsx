import { Badge, Button, Divider, Input, Footer, Navbar, PostCard } from "@nitrobrain/ui";
import { PreviewPanel, type TemplatePreviewProps } from "../../shared";
import { cx } from "../../utils";

const blogPosts = [
  {
    title: "The quiet details that make a product feel clear",
    description: "A practical guide to building calmer interfaces with thoughtful defaults.",
    date: "2026-12-02",
    tags: ["Design", "6 min read"],
    views: 1280,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Small systems, better software",
    description: "Why a few consistent patterns can make teams move faster.",
    date: "2026-11-26",
    tags: ["Engineering", "4 min read"],
    views: 842,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Making room for focused work",
    description: "Simple rituals for doing thoughtful work together, wherever you are.",
    date: "2026-11-19",
    tags: ["Culture", "5 min read"],
    views: 619,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "A better way to share early ideas",
    description: "How lightweight feedback loops help teams turn rough thoughts into good work.",
    date: "2026-11-12",
    tags: ["Creative process", "7 min read"],
    views: 531,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Designing for the in-between moments",
    description: "The overlooked transitions that make a digital experience feel human.",
    date: "2026-11-05",
    tags: ["Design", "5 min read"],
    views: 974,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "A field guide to useful defaults",
    description: "Thoughtful defaults reduce friction without taking choices away.",
    date: "2026-10-29",
    tags: ["Product", "8 min read"],
    views: 1102,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Building a more welcoming web",
    description: "Small accessibility improvements that make a meaningful difference.",
    date: "2026-10-22",
    tags: ["Accessibility", "6 min read"],
    views: 743,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "What makes a good creative partnership?",
    description: "A few lessons on curiosity, trust, and making better things together.",
    date: "2026-10-15",
    tags: ["Culture", "4 min read"],
    views: 468,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Keeping your component library healthy",
    description: "A simple maintenance routine for reusable UI that keeps growing.",
    date: "2026-10-08",
    tags: ["Engineering", "9 min read"],
    views: 893,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
  },
];

export function BlogSitePreview({ compact = false }: TemplatePreviewProps) {
  return (
    <div className="space-y-4">
      <Navbar
        logo={<span className="text-sm font-semibold tracking-tight text-fg">The Daily Edit</span>}
        items={[
          { id: "stories", label: "Stories", href: "#" },
          { id: "design", label: "Design", href: "#" },
          { id: "about", label: "About", href: "#" },
        ]}
        activeItemId="stories"
        endSlot={
          <Button size="sm" appearance="outlined" variant="secondary">
            Subscribe
          </Button>
        }
      />

      <div className={cx("grid gap-4", compact ? "grid-cols-1" : "grid-cols-[1fr_220px]")}>
        <main className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium text-fg">Featured story</h3>
              <Badge variant="info" size="sm">
                Editor’s pick
              </Badge>
            </div>
            <PostCard
              title={blogPosts[0].title}
              description={blogPosts[0].description}
              date={blogPosts[0].date}
              views={blogPosts[0].views}
              tags={blogPosts[0].tags}
              imageUrl={blogPosts[0].imageUrl}
              orientation="horizontal"
              size="lg"
              className="max-w-none"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium text-fg">Latest stories</h3>
              <Button size="sm">View all</Button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {blogPosts.slice(1, 4).map((post) => (
                <PostCard
                  key={post.title}
                  title={post.title}
                  description={post.description}
                  date={post.date}
                  views={post.views}
                  tags={post.tags}
                  imageUrl={post.imageUrl}
                  orientation="vertical"
                  size="sm"
                  textSize="sm"
                />
              ))}
            </div>
          </div>
        </main>

        {!compact && (
          <aside className="space-y-3">
            <PreviewPanel className="space-y-2">
              <p className="text-xs font-medium text-fg">A good read, weekly</p>
              <p className="text-[10px] leading-4 text-fg-muted">
                Get our latest ideas delivered straight to your inbox.
              </p>
              <Input type="email" placeholder="you@example.com" />
              <Button size="sm" fullWidth>Join the newsletter</Button>
              <Divider />
              <p className="text-[9px] text-fg-subtle">No spam. Unsubscribe anytime.</p>
            </PreviewPanel>
            <PreviewPanel className="space-y-2">
              <p className="text-[11px] font-medium text-fg">Explore topics</p>
              <div className="flex flex-wrap gap-1.5">
                {["Design", "Engineering", "Culture"].map((topic) => (
                  <Badge key={topic} variant="neutral" size="sm">{topic}</Badge>
                ))}
              </div>
            </PreviewPanel>
          </aside>
        )}
      </div>

      <Footer
        variant="bordered"
        brand="The Daily Edit"
        description="Ideas for a more thoughtful web."
        sections={[
          {
            title: "Explore",
            links: [
              { label: "Stories", href: "#" },
              { label: "Topics", href: "#" },
            ],
          },
          {
            title: "About",
            links: [
              { label: "Our story", href: "#" },
              { label: "Contact", href: "#" },
            ],
          },
        ]}
        copyright="© 2026 The Daily Edit. All rights reserved."
      />
    </div>
  );
}
