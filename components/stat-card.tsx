import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: ReactNode;
  accent?: "primary" | "secondary" | "accent" | "success" | "warning" | "info";
}

export function StatCard({ title, value, description, icon, accent = "primary" }: StatCardProps) {
  const badgeClass = {
    primary: "bg-primary text-primary-content",
    secondary: "bg-secondary text-secondary-content",
    accent: "bg-accent text-accent-content",
    success: "bg-success text-success-content",
    warning: "bg-warning text-warning-content",
    info: "bg-info text-info-content"
  }[accent];

  return (
    <article className="glass-card rounded-[1.7rem] p-5 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-base-content/60">{title}</p>
          <p className="mt-2 text-2xl font-black tracking-tight">{value}</p>
        </div>
        {icon && <div className={`grid h-12 w-12 place-items-center rounded-2xl ${badgeClass}`}>{icon}</div>}
      </div>
      {description && <p className="mt-3 text-sm leading-6 text-base-content/65">{description}</p>}
    </article>
  );
}
