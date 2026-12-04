export interface ShowcaseCategory {
  title: string;
  items: { id: string; label: string }[];
}

export const showcaseCategories: ShowcaseCategory[] = [
  {
    title: "Layout & Structure",
    items: [
      { id: "infocard", label: "InfoCard" },
      { id: "panel", label: "Panel" },
      { id: "card", label: "Card" },
      { id: "accordion", label: "Accordion" },
      { id: "divider", label: "Divider" },
      { id: "simpletable", label: "SimpleTable" },
      { id: "keyvaluelist", label: "KeyValueList" },
      { id: "timeline", label: "Timeline" },
      { id: "listgroup", label: "ListGroup" },
      { id: "datatable", label: "DataTable" },
    ],
  },
  {
    title: "Navigation",
    items: [
      { id: "navbar", label: "Navbar" },
      { id: "sidebar", label: "Sidebar" },
      { id: "bottomnavbar", label: "BottomNavbar" },
      { id: "breadcrumbs", label: "Breadcrumbs" },
      { id: "tabs", label: "Tabs" },
      { id: "segmentedcontrol", label: "SegmentedControl" },
      { id: "pagination", label: "Pagination" },
      { id: "stepper", label: "Stepper" },
    ],
  },
  {
    title: "Inputs & Controls",
    items: [
      { id: "button", label: "Button" },
      { id: "iconbutton", label: "IconButton" },
      { id: "input", label: "Input" },
      { id: "select", label: "Select" },
      { id: "switch", label: "Switch" },
      { id: "checkbox", label: "Checkbox" },
      { id: "radio", label: "Radio" },
      { id: "textarea", label: "Textarea" },
      { id: "slider", label: "Slider" },
      { id: "taginput", label: "TagInput" },
      { id: "combobox", label: "Combobox" },
      { id: "datepicker", label: "DatePicker" },
      { id: "form", label: "Form" },
      { id: "speeddial", label: "SpeedDial" },
    ],
  },
  {
    title: "Feedback & Status",
    items: [
      { id: "alert", label: "Alert" },
      { id: "banner", label: "Banner" },
      { id: "emptystate", label: "EmptyState" },
      { id: "notfound", label: "NotFound" },
      { id: "progressbar", label: "ProgressBar" },
      { id: "skeleton", label: "Skeleton" },
      { id: "statusdot", label: "StatusDot" },
      { id: "tooltip", label: "Tooltip" },
      { id: "numberticker", label: "NumberTicker" },
      { id: "toast", label: "Toast" },
      { id: "popover", label: "Popover" },
    ],
  },
  {
    title: "Data Display & Custom",
    items: [
      { id: "avatar", label: "Avatar" },
      { id: "badge", label: "Badge" },
      { id: "chip", label: "Chip" },
      { id: "carousel", label: "Carousel" },
      { id: "drawer", label: "Drawer" },
      { id: "modal", label: "Modal" },
      { id: "themetoggle", label: "ThemeToggle" },
      { id: "postcard", label: "PostCard" },
      { id: "footer", label: "Footer" },
      { id: "kbd", label: "Kbd" },
      { id: "codesnippet", label: "CodeSnippet" },
    ],
  },
];
