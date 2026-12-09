import { Badge, Button, Divider, SimpleTable } from "@nitrobrain/ui";
import { Download, Send } from "lucide-react";
import { PreviewHeading, PreviewPanel, type TemplatePreviewProps } from "../../shared";
import { cx } from "../../utils";

const invoiceItems = [
  { id: "1", description: "NitroUI Pro · 12 seats", quantity: "12", rate: "$29.00", amount: "$348.00" },
  { id: "2", description: "Design system audit", quantity: "1", rate: "$640.00", amount: "$640.00" },
  { id: "3", description: "Priority support · 3 months", quantity: "3", rate: "$84.00", amount: "$252.00" },
];

const invoiceColumns = [
  { key: "description" as const, header: "Description" },
  { key: "quantity" as const, header: "Qty" },
  { key: "rate" as const, header: "Rate" },
  { key: "amount" as const, header: "Amount" },
];

export function InvoicePreview({ compact = false }: TemplatePreviewProps) {
  return (
    <div className="space-y-3">
      <PreviewHeading
        title="Invoice NB-2048"
        description="Issued on 12 November 2026 · Due on 26 November 2026"
        actions={
          <>
            <Badge variant="success" size="sm">
              Paid
            </Badge>
            <Button size="sm" appearance="outlined" variant="secondary">
              <span className="inline-flex items-center gap-1.5">
                <Download className="h-3.5 w-3.5" />
                PDF
              </span>
            </Button>
          </>
        }
      />

      <div className={cx("grid gap-2", compact ? "grid-cols-2" : "grid-cols-3")}>
        <PreviewPanel className="space-y-1">
          <p className="text-[9px] uppercase tracking-[0.1em] text-fg-subtle">Billed to</p>
          <p className="text-[11px] font-medium text-fg">Nitro Labs Ltd.</p>
          <p className="text-[10px] leading-4 text-fg-muted">
            18 Orchard Street
            <br />
            London, W1K 3QT
          </p>
        </PreviewPanel>
        <PreviewPanel className="space-y-1">
          <p className="text-[9px] uppercase tracking-[0.1em] text-fg-subtle">From</p>
          <p className="text-[11px] font-medium text-fg">NitroBrain, Inc.</p>
          <p className="text-[10px] leading-4 text-fg-muted">
            440 Market Street
            <br />
            San Francisco, CA 94111
          </p>
        </PreviewPanel>
        {!compact && (
          <PreviewPanel className="space-y-1">
            <p className="text-[9px] uppercase tracking-[0.1em] text-fg-subtle">Payment</p>
            <p className="text-[11px] font-medium text-fg">Visa ending in 4242</p>
            <p className="text-[10px] leading-4 text-fg-muted">Paid on 18 November 2026</p>
          </PreviewPanel>
        )}
      </div>

      <PreviewPanel className="space-y-3">
        <SimpleTable columns={invoiceColumns} rows={invoiceItems} />
        <Divider />
        <div
          className={cx(
            "ml-auto space-y-1.5",
            compact ? "w-full" : "w-56"
          )}
        >
          <div className="flex items-center justify-between text-[10px] text-fg-muted">
            <span>Subtotal</span>
            <span className="text-fg-soft">$1,240.00</span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-fg-muted">
            <span>Tax (0%)</span>
            <span className="text-fg-soft">$0.00</span>
          </div>
          <div className="flex items-center justify-between border-t border-line pt-1.5 text-[11px] font-medium text-fg">
            <span>Total paid</span>
            <span>$1,240.00</span>
          </div>
        </div>
      </PreviewPanel>

      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2">
          <p className="text-[10px] text-fg-muted">
            Thank you for your business. Questions? billing@nitrobrain.dev
          </p>
          <Button size="sm" appearance="outlined" variant="secondary">
            <span className="inline-flex items-center gap-1.5">
              <Send className="h-3.5 w-3.5" />
              Send receipt
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}
