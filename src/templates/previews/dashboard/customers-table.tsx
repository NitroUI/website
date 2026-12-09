import type React from "react";
import { Avatar, Badge, Button, DataTable } from "@nitrobrain/ui";
import { Plus, Search } from "lucide-react";

export interface CustomersTablePreviewProps {
  compact?: boolean;
}

type CustomerRow = {
  id: string;
  name: string;
  company: string;
  plan: string;
  status: string;
  mrr: string;
};

const customers: CustomerRow[] = [
  {
    id: "1",
    name: "Ada Lovelace",
    company: "Analytical Engines",
    plan: "Enterprise",
    status: "Active",
    mrr: "$2,400",
  },
  {
    id: "2",
    name: "Grace Hopper",
    company: "Compiler Co.",
    plan: "Pro",
    status: "Active",
    mrr: "$890",
  },
  {
    id: "3",
    name: "Alan Turing",
    company: "Bletchley Labs",
    plan: "Pro",
    status: "Trial",
    mrr: "$0",
  },
  {
    id: "4",
    name: "Katherine Johnson",
    company: "Orbital Systems",
    plan: "Enterprise",
    status: "Active",
    mrr: "$3,100",
  },
  {
    id: "5",
    name: "Linus Torvalds",
    company: "Kernel Works",
    plan: "Starter",
    status: "Past due",
    mrr: "$190",
  },
  {
    id: "6",
    name: "Margaret Hamilton",
    company: "Apollo Software",
    plan: "Pro",
    status: "Active",
    mrr: "$890",
  },
];

type CustomerColumn = {
  key: keyof CustomerRow & string;
  header: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  render?: (value: CustomerRow[keyof CustomerRow], row: CustomerRow) => React.ReactNode;
};

const statusTone = (status: string) => {
  if (status === "Active") return "success" as const;
  if (status === "Trial") return "info" as const;
  if (status === "Past due") return "danger" as const;
  return "neutral" as const;
};

export function CustomersTablePreview({ compact = false }: CustomersTablePreviewProps) {
  const columns: CustomerColumn[] = [
    {
      key: "name",
      header: "Customer",
      sortable: true,
      render: (_value, row) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-fg">{row.name}</p>
            <p className="truncate text-[10px] text-fg-subtle">{row.company}</p>
          </div>
        </div>
      ),
    },
    { key: "plan", header: "Plan" },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <Badge variant={statusTone(String(value))} size="sm">
          {String(value)}
        </Badge>
      ),
    },
    ...(compact
      ? []
      : [
          {
            key: "mrr" as const,
            header: "MRR",
            align: "right" as const,
          },
        ]),
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-tight text-fg">Customers</h3>
          <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">
            Manage accounts, plans and billing status.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button size="sm">
            <span className="inline-flex items-center gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              Add customer
            </span>
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="basis-[calc(50%-0.25rem)] shrink-0 rounded-xl border border-line bg-surface p-3 sm:basis-[calc(33.333%-0.375rem)]">
          <p className="text-[10px] uppercase tracking-[0.08em] text-fg-subtle">Customers</p>
          <p className="mt-1 text-lg font-medium text-fg">2,480</p>
        </div>
        <div className="basis-[calc(50%-0.25rem)] shrink-0 rounded-xl border border-line bg-surface p-3 sm:basis-[calc(33.333%-0.375rem)]">
          <p className="text-[10px] uppercase tracking-[0.08em] text-fg-subtle">Active</p>
          <p className="mt-1 text-lg font-medium text-fg">2,214</p>
        </div>
        <div className="basis-[calc(50%-0.25rem)] shrink-0 rounded-xl border border-line bg-surface p-3 sm:basis-[calc(33.333%-0.375rem)]">
          <p className="text-[10px] uppercase tracking-[0.08em] text-fg-subtle">MRR</p>
          <p className="mt-1 text-lg font-medium text-fg">$84.2k</p>
        </div>
      </div>

      <DataTable<CustomerRow>
        rowKey="id"
        data={customers}
        columns={columns}
        searchable={!compact}
        pagination={!compact}
        pageSize={4}
        pageSizeOptions={[4, 8, 12]}
        compact
        searchPlaceholder="Search customers..."
        emptyMessage="No customers match your search."
      />

      {!compact && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <Search className="h-3.5 w-3.5" />
            Search, sort and paginate the full directory.
          </span>
          <Button size="sm" appearance="outlined" variant="secondary">
            Export CSV
          </Button>
        </div>
      )}
    </div>
  );
}
