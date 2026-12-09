import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Divider,
  EmptyState,
  Footer,
  Form,
  FormGroup,
  FormLabel,
  IconButton,
  Input,
  Navbar,
  Panel,
  PostCard,
  SegmentedControl,
  ThemeToggle,
} from "@nitrobrain/ui";
import { ArrowRight, Bookmark, BookOpen, Clock3, Search } from "lucide-react";
import { clsx as cx } from "clsx";

export interface BlogSitePreviewProps {
  compact?: boolean;
}

type BlogPost = {
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  views: number;
  imageUrl: string;
  author: string;
  authorRole: string;
  authorImage: string;
};

const blogPosts: BlogPost[] = [
  {
    title: "The quiet details that make a product feel clear",
    description: "A practical guide to building calmer interfaces with thoughtful defaults.",
    category: "Design",
    date: "Dec 2, 2026",
    readTime: "6 min read",
    views: 1280,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
    author: "Maya Chen",
    authorRole: "Design editor",
    authorImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "Small systems, better software",
    description: "Why a few consistent patterns can make teams move faster.",
    category: "Engineering",
    date: "Nov 26, 2026",
    readTime: "4 min read",
    views: 842,
    imageUrl:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    author: "Jon Bell",
    authorRole: "Staff engineer",
    authorImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "Making room for focused work",
    description: "Simple rituals for doing thoughtful work together, wherever you are.",
    category: "Culture",
    date: "Nov 19, 2026",
    readTime: "5 min read",
    views: 619,
    imageUrl:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=900&auto=format&fit=crop&q=80",
    author: "Nia Williams",
    authorRole: "Culture writer",
    authorImage:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "A better way to share early ideas",
    description: "Lightweight feedback loops help teams turn rough thoughts into good work.",
    category: "Product",
    date: "Nov 12, 2026",
    readTime: "7 min read",
    views: 531,
    imageUrl:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&auto=format&fit=crop&q=80",
    author: "Maya Chen",
    authorRole: "Design editor",
    authorImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "Designing for the in-between moments",
    description: "The overlooked transitions that make a digital experience feel human.",
    category: "Design",
    date: "Nov 5, 2026",
    readTime: "5 min read",
    views: 974,
    imageUrl:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=80",
    author: "Alex Morgan",
    authorRole: "Contributing writer",
    authorImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "A field guide to useful defaults",
    description: "Thoughtful defaults reduce friction without taking choices away.",
    category: "Product",
    date: "Oct 29, 2026",
    readTime: "8 min read",
    views: 1102,
    imageUrl:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=900&auto=format&fit=crop&q=80",
    author: "Jon Bell",
    authorRole: "Staff engineer",
    authorImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "Building a more welcoming web",
    description: "Small accessibility improvements that make a meaningful difference.",
    category: "Design",
    date: "Oct 22, 2026",
    readTime: "6 min read",
    views: 743,
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&auto=format&fit=crop&q=80",
    author: "Nia Williams",
    authorRole: "Culture writer",
    authorImage:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "What makes a good creative partnership?",
    description: "Lessons on curiosity, trust, and making better things together.",
    category: "Culture",
    date: "Oct 15, 2026",
    readTime: "4 min read",
    views: 468,
    imageUrl:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&auto=format&fit=crop&q=80",
    author: "Alex Morgan",
    authorRole: "Contributing writer",
    authorImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=96&auto=format&fit=crop&q=80",
  },
  {
    title: "Keeping your component library healthy",
    description: "A simple maintenance routine for reusable UI that keeps growing.",
    category: "Engineering",
    date: "Oct 8, 2026",
    readTime: "9 min read",
    views: 893,
    imageUrl:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=900&auto=format&fit=crop&q=80",
    author: "Jon Bell",
    authorRole: "Staff engineer",
    authorImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&auto=format&fit=crop&q=80",
  },
];

const topics = ["All", "Design", "Engineering", "Product", "Culture"].map((label) => ({
  id: label,
  label,
}));

export function BlogSitePreview({ compact = false }: BlogSitePreviewProps) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [saved, setSaved] = useState(false);
  const featuredPost = blogPosts[0];
  const searchTerm = query.trim().toLowerCase();
  const visiblePosts = blogPosts.slice(1).filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const matchesQuery =
      !searchTerm ||
      `${post.title} ${post.description} ${post.category} ${post.author}`
        .toLowerCase()
        .includes(searchTerm);
    return matchesCategory && matchesQuery;
  });
  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-3 sm:px-5 lg:px-8">
      <Navbar
        surface="solid"
        sticky
        logo={
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-fg">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-fg">
              <BookOpen className="h-4 w-4" />
            </span>
            The Daily Edit
          </span>
        }
        items={[
          { id: "stories", label: "Stories", href: "#" },
          { id: "design", label: "Design", href: "#" },
          { id: "ideas", label: "Ideas", href: "#" },
          { id: "about", label: "About", href: "#" },
        ]}
        activeItemId="stories"
        endSlot={
          <div className="flex items-center gap-2">
            <ThemeToggle themes={["white", "dark"]} size="sm" />
            <Button size="sm">Get the newsletter</Button>
          </div>
        }
      />

      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Make space for good ideas.
          </h1>
          <p className="mt-1 max-w-xl text-sm leading-6 text-fg-muted">
            Notes on design, technology, and the thoughtful work happening between them.
          </p>
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-fg-subtle">
          Issue 014 <span className="px-1 text-primary">/</span> December 2026
        </p>
      </header>

      <article
        className={cx(
          "group relative grid overflow-hidden rounded-2xl border border-line bg-elevated shadow-highlight",
          !compact && "md:grid-cols-[1.05fr_.95fr]"
        )}
      >
        <div className="flex flex-col items-start justify-center gap-4 p-5 sm:p-7">
          <Badge variant="warning" size="sm">
            Editor&apos;s pick · {featuredPost.category}
          </Badge>
          <div className="space-y-2">
            <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight text-fg sm:text-3xl">
              {featuredPost.title}
            </h2>
            <p className="max-w-lg text-sm leading-6 text-fg-muted">
              {featuredPost.description} A closer look at the small choices that make digital
              spaces feel welcoming.
            </p>
          </div>
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Avatar
                src={featuredPost.authorImage}
                name={featuredPost.author}
                size="sm"
              />
              <span>
                <span className="block text-xs font-medium text-fg">{featuredPost.author}</span>
                <span className="block text-[10px] text-fg-subtle">
                  {featuredPost.authorRole} · {featuredPost.date}
                </span>
              </span>
            </div>
            <Button size="sm">
              Read the story
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
        <div className="relative h-56 overflow-hidden md:h-full md:min-h-[20rem]">
          <img
            src={featuredPost.imageUrl}
            alt="Abstract shapes in warm light"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <Badge variant="neutral" size="sm">
              <span className="inline-flex items-center gap-1">
                <Clock3 className="h-3 w-3" />
                {featuredPost.readTime}
              </span>
            </Badge>
          </div>
          <div className="absolute bottom-4 right-4">
            <IconButton
              icon={<Bookmark className={cx("h-4 w-4", saved && "fill-current")} />}
              label={saved ? "Remove from reading list" : "Save to reading list"}
              variant="primary"
              onClick={() => setSaved((current) => !current)}
            />
          </div>
        </div>
      </article>

      <div className={cx("grid gap-5", compact ? "grid-cols-1" : "xl:grid-cols-[minmax(0,1fr)_280px]")}>
        <main className="min-w-0 space-y-4">
          <section aria-labelledby="latest-stories">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                  The journal
                </p>
                <h2 id="latest-stories" className="mt-1 text-xl font-semibold tracking-tight text-fg">
                  Latest stories
                </h2>
              </div>
              <div className="w-full sm:w-56">
                <Input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search stories..."
                  aria-label="Search stories"
                  clearable
                />
              </div>
            </div>

            <div className="mt-3 overflow-x-auto pb-1">
              <SegmentedControl
                items={topics}
                value={category}
                onChange={setCategory}
                className="min-w-max"
              />
            </div>

            {visiblePosts.length > 0 ? (
              <div className={cx("mt-3 grid items-start gap-3", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
                {visiblePosts.map((post) => (
                  <PostCard
                    key={post.title}
                    title={post.title}
                    description={post.description}
                    date={post.date}
                    views={post.views}
                    tags={[post.category, post.readTime]}
                    imageUrl={post.imageUrl}
                    orientation="vertical"
                    size="sm"
                    textSize="sm"
                    className="w-full max-w-none"
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No stories found"
                description="Try another search or choose a different topic."
                icon={<Search className="h-5 w-5" />}
              />
            )}
          </section>

          <section className="space-y-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                Hand-picked
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-fg">
                The editors&apos; reading list
              </h2>
            </div>
            <div className={cx("grid items-start gap-3", compact ? "grid-cols-1" : "md:grid-cols-3")}>
              {blogPosts.slice(1, 4).map((post) => (
                <PostCard
                    key={post.title}
                    title={post.title}
                    description={post.description}
                    date={post.date}
                    views={post.views}
                    tags={[post.category, post.readTime]}
                    imageUrl={post.imageUrl}
                    orientation="vertical"
                    size="sm"
                    textSize="sm"
                    className="w-full max-w-none"
                />
              ))}
            </div>
          </section>
        </main>

        <aside className="space-y-3">
          <Panel
            title="The Sunday Edit"
            description="One thoughtful email, every Sunday. No noise."
            actions={<Badge variant="success" size="sm">Free</Badge>}
          >
            {subscribed ? (
              <div className="space-y-2">
                <Badge variant="success" size="sm">You&apos;re on the list</Badge>
                <p className="text-xs leading-5 text-fg-muted">
                  The next edition will arrive at {email}.
                </p>
              </div>
            ) : (
              <Form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubscribed(true);
                }}
                className="space-y-2"
              >
                <FormGroup>
                  <FormLabel required>Email address</FormLabel>
                  <Input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </FormGroup>
                <Button type="submit" size="sm" fullWidth>
                  Join 12,000 readers
                </Button>
              </Form>
            )}
            <Divider className="my-3" />
            <p className="text-[10px] leading-4 text-fg-subtle">
              Curated by people, not algorithms. Unsubscribe anytime.
            </p>
          </Panel>

          <Panel title="Most read" description="What the community is reading now.">
            <ol className="space-y-3">
              {blogPosts.slice(1, 4).map((post, index) => (
                <li key={post.title} className="flex gap-3">
                  <span className="text-xl font-semibold tracking-tight text-primary/50">
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium leading-5 text-fg">{post.title}</p>
                    <p className="mt-0.5 text-[10px] text-fg-subtle">
                      {post.category} · {post.readTime}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>

        </aside>
      </div>

      <Footer
        variant="bordered"
        brand="The Daily Edit"
        description="A journal for people who care about what they put into the world."
        sections={[
          {
            title: "Explore",
            links: [
              { label: "Latest stories", href: "#" },
              { label: "Design", href: "#" },
              { label: "Engineering", href: "#" },
            ],
          },
          {
            title: "The publication",
            links: [
              { label: "About us", href: "#" },
              { label: "Write for us", href: "#" },
              { label: "Contact", href: "#" },
            ],
          },
        ]}
        copyright="© 2026 The Daily Edit. Made for curious minds."
      />
    </div>
  );
}
