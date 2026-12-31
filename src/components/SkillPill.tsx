import { cn } from "@/lib/utils";

export function SkillPill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "match" | "missing" | "brand";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium",
        tone === "neutral" && "border-border bg-secondary text-secondary-foreground",
        tone === "match" && "border-success/30 bg-success/10 text-success",
        tone === "missing" && "border-destructive/30 bg-destructive/10 text-destructive",
        tone === "brand" && "border-primary/25 bg-accent text-accent-foreground",
      )}
    >
      {children}
    </span>
  );
}
