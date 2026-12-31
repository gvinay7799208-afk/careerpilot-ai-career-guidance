import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function MeterBar({
  value,
  className,
  delay = 0,
}: {
  value: number;
  className?: string;
  delay?: number;
}) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(value), 60 + delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);

  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div
        className="gradient-brand h-full rounded-full"
        style={{ width: `${shown}%`, transition: "width 900ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      />
    </div>
  );
}

export function LabeledMeter({
  label,
  value,
  delay = 0,
}: {
  label: string;
  value: number;
  delay?: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm font-semibold text-muted-foreground">{value}%</span>
      </div>
      <MeterBar value={value} delay={delay} />
    </div>
  );
}
