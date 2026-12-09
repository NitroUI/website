export type TemplateCategory =
  | "Dashboard"
  | "Forms"
  | "Application"
  | "Marketing"
  | "Commerce";

export interface TemplateMeta {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  tags: string[];
  components: string[];
}

export const templateCategories: TemplateCategory[] = [
  "Dashboard",
  "Forms",
  "Application",
  "Marketing",
  "Commerce",
];

export const templates: TemplateMeta[] = [
  {
    id: "analytics-dashboard",
    name: "Analytics dashboard",
    description:
      "A sales overview with KPI cards, revenue progress, channel performance and recent orders.",
    category: "Dashboard",
    tags: ["Analytics", "Revenue", "Admin"],
    components: ["Sidebar", "Panel", "Badge", "Button", "IconButton", "ThemeToggle", "NumberTicker", "ProgressBar", "Avatar", "DataTable"],
  },
  {
    id: "customers-table",
    name: "Customers table",
    description:
      "A searchable customer directory with plans, status badges, revenue and pagination.",
    category: "Dashboard",
    tags: ["DataTable", "Search", "Admin"],
    components: ["DataTable", "Avatar", "Badge", "Button"],
  },
  {
    id: "sign-in",
    name: "Sign in",
    description:
      "A focused authentication card with email and password fields, social sign-in and remember-me.",
    category: "Forms",
    tags: ["Auth", "Form", "SSO"],
    components: ["Form", "Input", "Checkbox", "Button", "Divider"],
  },
  {
    id: "contact-form",
    name: "Contact form",
    description:
      "A sales and support contact form with topic selection, validation-ready fields and response details.",
    category: "Forms",
    tags: ["Lead gen", "Support", "Form"],
    components: ["Form", "Input", "Select", "Textarea", "Checkbox", "Badge", "Divider", "Button"],
  },
  {
    id: "settings",
    name: "Workspace settings",
    description:
      "Account settings with a section rail, profile fields, notification switches and a danger zone.",
    category: "Application",
    tags: ["Preferences", "Switches", "Admin"],
    components: ["ListGroup", "SegmentedControl", "Form", "Input", "Select", "Switch", "Divider", "Button"],
  },
  {
    id: "user-profile",
    name: "User profile",
    description:
      "A profile header with avatar, role, stats and recent activity built from timeline and key-value lists.",
    category: "Application",
    tags: ["Profile", "Timeline", "Activity"],
    components: ["Avatar", "Badge", "StatusDot", "Timeline", "KeyValueList", "Button"],
  },
  {
    id: "onboarding",
    name: "Onboarding flow",
    description:
      "A stepped workspace setup with plan selection, team invites and a progress checklist.",
    category: "Application",
    tags: ["Stepper", "Setup", "Wizard"],
    components: ["Stepper", "Form", "Input", "Select", "RadioGroup", "Checkbox", "ProgressBar", "Badge", "Button"],
  },
  {
    id: "notifications",
    name: "Notification inbox",
    description:
      "An inbox with filters, unread states, mention badges and mark-all-read actions.",
    category: "Application",
    tags: ["Inbox", "Filters", "Activity"],
    components: ["SegmentedControl", "EmptyState", "Badge", "Button"],
  },
  {
    id: "pricing",
    name: "Pricing page",
    description:
      "Three pricing tiers with monthly and annual billing, feature lists and a highlighted plan.",
    category: "Marketing",
    tags: ["Plans", "Billing", "Marketing"],
    components: ["SegmentedControl", "Badge", "Button", "Divider"],
  },
  {
    id: "invoice",
    name: "Invoice",
    description:
      "A print-ready invoice with billing addresses, line items, totals and payment status.",
    category: "Commerce",
    tags: ["Billing", "Table", "Receipt"],
    components: ["SimpleTable", "Badge", "Button", "Divider"],
  },
  {
    id: "sign-up",
    name: "Create account",
    description:
      "A registration card with name, work email, password strength and terms acceptance.",
    category: "Forms",
    tags: ["Auth", "Registration", "Form"],
    components: ["Form", "Input", "Checkbox", "Divider", "Button"],
  },
  {
    id: "reset-password",
    name: "Reset password",
    description:
      "A password recovery screen with email confirmation and a clear next-step state.",
    category: "Forms",
    tags: ["Auth", "Recovery", "Form"],
    components: ["Form", "Input", "Alert", "Button"],
  },
  {
    id: "blog-site",
    name: "Blog site",
    description:
      "A polished editorial homepage with featured stories, searchable topics, trending reads, and a newsletter.",
    category: "Marketing",
    tags: ["Blog", "Editorial", "Publishing"],
    components: [
      "Navbar",
      "ThemeToggle",
      "Badge",
      "Button",
      "Avatar",
      "IconButton",
      "Input",
      "SegmentedControl",
      "PostCard",
      "Panel",
      "Form",
      "FormGroup",
      "FormLabel",
      "Divider",
      "EmptyState",
      "Footer",
    ],
  },
  {
    id: "team-members",
    name: "Team members",
    description:
      "A member directory with roles, invite status, search and access actions.",
    category: "Application",
    tags: ["Team", "Access", "Admin"],
    components: ["Avatar", "Badge", "StatusDot", "Input", "Button", "IconButton", "EmptyState"],
  },
  {
    id: "messages",
    name: "Messages",
    description:
      "A split chat view with conversation list, message thread and composer.",
    category: "Application",
    tags: ["Chat", "Inbox", "Messaging"],
    components: ["Avatar", "Badge", "StatusDot", "Input", "Button"],
  },
  {
    id: "checkout",
    name: "Checkout",
    description:
      "A two-column checkout with contact, shipping and payment fields plus order summary.",
    category: "Commerce",
    tags: ["Payments", "Cart", "Form"],
    components: ["Form", "Input", "Checkbox", "Badge", "Divider", "Button"],
  },
  {
    id: "help-center",
    name: "Help center",
    description:
      "A support hub with search, topic categories, popular articles and a contact action.",
    category: "Marketing",
    tags: ["Support", "Docs", "Search"],
    components: ["Input", "Accordion", "Panel", "Button"],
  },
];
