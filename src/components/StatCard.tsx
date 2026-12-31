import type { LucideIcon } from "lucide-react";
import { MeterBar } from "@/components/MeterBar";

type Props = {
  label: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
  progress?: number;
};

export function StatCard({ label, value, icon: Icon, hint, progress }: Props) {
  return (
    <div className="card-surface hover-lift p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <span className="gradient-brand inline-flex size-10 items-center justify-center rounded-xl text-primary-foreground">
          <Icon className="size-5" />
        </span>
      </div>
      {typeof progress === "number" ? <MeterBar value={progress} className="mt-4" /> : null}
      {hint ? <p className="mt-3 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
