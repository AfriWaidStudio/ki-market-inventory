import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputCls =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary";

export function Section({
  title,
  description,
  actions,
  children,
  className,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("paper rounded-lg p-4", className)}>
      <div className="rule-double flex flex-wrap items-start justify-between gap-3 pb-2.5">
        <div>
          <h2 className="headline text-lg">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
        </div>
        {actions}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function TabBar<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1">
      {tabs.map((t) => (
        <button
          key={t.value}
          onClick={() => onChange(t.value)}
          className={cn(
            "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            value === t.value
              ? "bg-primary/15 text-primary"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border px-4 py-10 text-center">
      <div className="text-sm text-muted-foreground">{title}</div>
      {hint && <div className="mt-1 text-xs text-muted-foreground/70">{hint}</div>}
    </div>
  );
}

/** Structured loading placeholder — keeps layout steady while data loads. */
export function Shimmer({ rows = 3, className }: { rows?: number; className?: string }) {
  return (
    <div className={cn("space-y-3", className)} aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="shimmer h-14 rounded-md" style={{ opacity: 1 - i * 0.18 }} />
      ))}
    </div>
  );
}

export function Btn({
  children,
  onClick,
  variant = "primary",
  disabled,
  type = "button",
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "danger";
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  const map = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    ghost: "border border-border text-foreground hover:bg-muted",
    danger: "border border-border text-[color:var(--loss)] hover:bg-muted",
  } as const;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-md px-3 py-1.5 text-xs font-medium disabled:opacity-50",
        map[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ===== Market-gazette primitives ===== */

/** Horizontal scale showing where an item sits between cheapest and dearest. */
export function SpreadBar({
  low,
  high,
  value,
  className,
}: {
  low: number;
  high: number;
  value: number;
  className?: string;
}) {
  const span = Math.max(high - low, Number.EPSILON);
  const pct = Math.min(100, Math.max(0, ((value - low) / span) * 100));
  return (
    <div className={cn("relative h-1.5 w-full rounded-full bg-muted", className)}>
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-[color:var(--profit)]"
        style={{ width: `${Math.max(pct, 4)}%` }}
      />
    </div>
  );
}

export type TrustLevel = "confirmed" | "likely" | "single" | "sample" | "none";

const TRUST_COPY: Record<TrustLevel, { label: string; cls: string }> = {
  confirmed: { label: "Confirmed", cls: "bg-[color:var(--profit)]/15 text-[color:var(--profit)]" },
  likely: { label: "Likely", cls: "bg-primary/10 text-primary" },
  single: { label: "Single report", cls: "bg-[color:var(--warning)]/15 text-[color:var(--warning)]" },
  sample: { label: "Sample — not real", cls: "bg-muted text-muted-foreground" },
  none: { label: "No data yet", cls: "bg-muted text-muted-foreground" },
};

/** Visual tier for how much a price can be trusted right now. */
export function TrustBadge({ level, className }: { level: TrustLevel; className?: string }) {
  const t = TRUST_COPY[level];
  return (
    <span
      className={cn("inline-flex items-center rounded-sm px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide", t.cls, className)}
    >
      {t.label}
    </span>
  );
}

/** Onyix tank meter — a fuel gauge, not a ratio. */
export function FuelGauge({
  fraction,
  caption,
  className,
}: {
  fraction: number;
  caption?: string;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, fraction * 100));
  const tone = pct > 40 ? "bg-primary" : pct > 15 ? "bg-[color:var(--warning)]" : "bg-[color:var(--loss)]";
  return (
    <div className={cn("select-none", className)}>
      <div className="relative h-5 overflow-hidden rounded-sm border border-border bg-muted">
        <div className={cn("absolute inset-y-0 left-0 transition-all", tone)} style={{ width: `${pct}%` }} />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 7px, var(--color-card) 7px 9px)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-semibold text-foreground">
          {pct.toFixed(0)}%
        </div>
      </div>
      {caption && <div className="mt-1 text-[11px] text-muted-foreground">{caption}</div>}
    </div>
  );
}

/** One ruled ledger line: label left, monospace value right. */
export function LedgerRow({
  label,
  sub,
  value,
  tone,
  right,
  onClick,
  className,
}: {
  label: ReactNode;
  sub?: ReactNode;
  value?: ReactNode;
  tone?: "profit" | "loss" | "warning" | "default";
  right?: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const toneCls =
    tone === "profit"
      ? "text-[color:var(--profit)]"
      : tone === "loss"
        ? "text-[color:var(--loss)]"
        : tone === "warning"
          ? "text-[color:var(--warning)]"
          : "text-foreground";
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      onClick={onClick}
      className={cn(
        "hairline flex w-full flex-wrap items-center justify-between gap-2 px-1 py-2.5 text-left",
        onClick && "cursor-pointer hover:bg-muted/60",
        className,
      )}
    >
      <div className="min-w-0">
        <div className="text-sm font-medium leading-tight">{label}</div>
        {sub && <div className="mt-0.5 text-xs text-muted-foreground">{sub}</div>}
      </div>
      <div className="flex items-center gap-2">
        {value != null && <div className={cn("text-sm font-semibold tabular-nums", toneCls)}>{value}</div>}
        {right}
      </div>
    </Comp>
  );
}

/** Client-side CSV export so any table on any module is takeaway-ready. */
export function downloadCsv(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => escape(r[h])).join(",")),
  ].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
