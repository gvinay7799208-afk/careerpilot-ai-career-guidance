import { CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/Logo";
import { BRAND } from "@/data/careerpilot";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-4 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Logo />
          <h1 className="mt-8 font-display text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="gradient-brand relative hidden flex-col justify-center px-12 lg:flex">
        <div className="max-w-md">
          <p className="font-display text-3xl font-bold leading-tight text-primary-foreground">
            {BRAND.tagline}
          </p>
          <ul className="mt-8 space-y-4 text-primary-foreground/90">
            {[
              "Resume score with section-level feedback",
              "Job match score against any job description",
              "Skill gap analysis for your target role",
              "Kanban tracker for every application",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 p-5 backdrop-blur">
            <p className="text-sm text-primary-foreground/90">
              “CareerPilot showed me the four skills I was missing for full stack roles. I closed
              two of them and my match score went from 68% to 91%.”
            </p>
            <p className="mt-3 text-xs font-semibold text-primary-foreground">
              Final-year CSE student, Hyderabad
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
