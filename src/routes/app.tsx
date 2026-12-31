import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bell,
  FileText,
  GaugeCircle,
  Kanban,
  LayoutDashboard,
  Menu,
  ScanSearch,
  Settings,
  Sparkles,
  Target,
  User,
  X,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";
import { user } from "@/data/careerpilot";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

const nav = [
  { label: "Dashboard", to: "/app" as const, icon: LayoutDashboard },
  { label: "Resume Builder", to: "/app/resume-builder" as const, icon: FileText },
  { label: "Resume Analyzer", to: "/app/resume-analyzer" as const, icon: ScanSearch },
  { label: "Job Matching", to: "/app/job-matching" as const, icon: Target },
  { label: "Skill Gap", to: "/app/skill-gap" as const, icon: BarChart3 },
  { label: "Career Readiness", to: "/app/career-readiness" as const, icon: GaugeCircle },
  { label: "Applications", to: "/app/applications" as const, icon: Kanban },
  { label: "Recommendations", to: "/app/recommendations" as const, icon: Sparkles },
  { label: "Profile", to: "/app/profile" as const, icon: User },
  { label: "Settings", to: "/app/settings" as const, icon: Settings },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-1">
      {nav.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          activeOptions={{ exact: item.to === "/app" }}
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          activeProps={{
            className: "bg-accent text-accent-foreground font-semibold hover:bg-accent",
          }}
        >
          <item.icon className="size-4.5 shrink-0" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

function AppLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar px-4 py-5 lg:flex">
        <Logo to="/app" />
        <div className="mt-7 flex-1 overflow-y-auto">
          <NavList />
        </div>
        <div className="gradient-soft mt-4 rounded-xl border border-border p-4">
          <p className="font-display text-sm font-semibold">Target role</p>
          <p className="mt-1 text-xs text-muted-foreground">{user.targetRole}</p>
          <Button variant="brand" size="sm" className="mt-3 w-full" asChild>
            <Link to="/app/skill-gap">Close my skill gap</Link>
          </Button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 glass">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
            <div className="lg:hidden">
              <Logo to="/app" />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Notifications">
                <Bell className="size-5" />
              </Button>
              <Link
                to="/app/profile"
                className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 hover-lift"
              >
                <span className="gradient-brand inline-flex size-7 items-center justify-center rounded-full text-xs font-bold text-primary-foreground">
                  RG
                </span>
                <span className="hidden text-sm font-medium sm:inline">{user.name}</span>
              </Link>
            </div>
          </div>
          {open ? (
            <div className="border-t border-border bg-card px-3 py-3 lg:hidden">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
          ) : null}
        </header>

        <main className={cn("mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8")}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
