import type { ReactNode } from "react";

interface PageHeaderProps {
  badge?: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeader({ badge, title, description, action }: PageHeaderProps) {
  return (
    <section className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-base-300 bg-base-100/85 p-6 shadow-soft backdrop-blur lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-3xl">
        {badge && <div className="badge badge-primary badge-outline mb-3 font-semibold">{badge}</div>}
        <h1 className="text-3xl font-black tracking-tight text-base-content sm:text-4xl">{title}</h1>
        <p className="mt-3 text-base leading-7 text-base-content/70">{description}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </section>
  );
}
