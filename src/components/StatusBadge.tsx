import type { AppStatus } from "@/data/careerpilot";
import { cn } from "@/lib/utils";

const styles: Record<AppStatus, string> = {
  Applied: "bg-muted text-muted-foreground",
  Shortlisted: "bg-info/12 text-info",
  Interview: "bg-warning/18 text-warning",
  Selected: "bg-success/14 text-success",
  Rejected: "bg-destructive/12 text-destructive",
};

export function StatusBadge({ status, className }: { status: AppStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        styles[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
