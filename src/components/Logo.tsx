import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";

export function Logo({ to = "/" as const }: { to?: "/" | "/app" }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5">
      <span className="gradient-brand inline-flex size-9 items-center justify-center rounded-xl text-primary-foreground shadow-soft">
        <Compass className="size-5" />
      </span>
      <span className="font-display text-lg font-bold tracking-tight">CareerPilot</span>
    </Link>
  );
}
