import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Briefcase, FileText, GaugeCircle, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { ScoreRing } from "@/components/ScoreRing";
import { LabeledMeter } from "@/components/MeterBar";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { SkillPill } from "@/components/SkillPill";
import {
  applications,
  missingSkills,
  readinessBreakdown,
  recommendedJobs,
  scores,
  user,
} from "@/data/careerpilot";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Dashboard — CareerPilot" },
      {
        name: "description",
        content: "Your resume score, job match, career readiness and recent applications.",
      },
      { property: "og:title", content: "Dashboard — CareerPilot" },
      {
        property: "og:description",
        content: "Your resume score, job match, career readiness and recent applications.",
      },
    ],
  }),
  component: Dashboard,
});

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function Dashboard() {
  const recent = applications.slice(0, 4);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title={`${greeting()}, ${user.name.split(" ")[0]} 👋`}
        description={`Here's where you stand against your target role: ${user.targetRole}.`}
        action={
          <Button variant="brand" asChild>
            <Link to="/app/resume-analyzer">Re-analyze my resume</Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Resume Score" value={`${scores.resume}%`} icon={FileText} progress={scores.resume} hint="+6 points since last analysis" />
        <StatCard label="Job Match" value={`${scores.jobMatch}%`} icon={Target} progress={scores.jobMatch} hint="Java Full Stack Developer JD" />
        <StatCard label="Career Readiness" value={`${scores.readiness}%`} icon={GaugeCircle} progress={scores.readiness} hint="Certifications are holding you back" />
        <StatCard label="Applications" value={`${scores.applications}`} icon={Briefcase} hint="3 active interviews this month" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="card-surface p-6 lg:col-span-1">
          <h2 className="font-display text-lg font-semibold">Career readiness</h2>
          <p className="mt-1 text-sm text-muted-foreground">Overall score out of 100</p>
          <div className="mt-5 flex justify-center">
            <ScoreRing value={scores.readiness} size={180} label="Readiness" />
          </div>
          <Button variant="softBrand" className="mt-5 w-full" asChild>
            <Link to="/app/career-readiness">
              See the full breakdown <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </section>

        <section className="card-surface p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold">What makes up your score</h2>
          <div className="mt-6 space-y-5">
            {readinessBreakdown.map((r, i) => (
              <LabeledMeter key={r.label} label={r.label} value={r.value} delay={i * 110} />
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-border bg-surface p-4">
            <p className="text-sm font-semibold">Missing skills for your target role</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {missingSkills.map((s) => (
                <SkillPill key={s} tone="missing">
                  {s}
                </SkillPill>
              ))}
              <SkillPill tone="missing">REST API depth</SkillPill>
            </div>
          </div>
        </section>
      </div>

      <section className="card-surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-6">
          <h2 className="font-display text-lg font-semibold">Recent applications</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/applications">
              Open tracker <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3 font-semibold">Company</th>
                <th className="px-6 py-3 font-semibold">Position</th>
                <th className="px-6 py-3 font-semibold">Date</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0 hover:bg-secondary/60">
                  <td className="px-6 py-4 font-semibold">{a.company}</td>
                  <td className="px-6 py-4 text-muted-foreground">{a.title}</td>
                  <td className="px-6 py-4 text-muted-foreground">{a.date}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={a.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-lg font-semibold">Recommended for You</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/recommendations">View all</Link>
          </Button>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {recommendedJobs.slice(0, 3).map((j) => (
            <article key={j.title} className="card-surface hover-lift p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display font-semibold">{j.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {j.company} · {j.location}
                  </p>
                </div>
                <span className="rounded-full bg-success/12 px-2.5 py-1 text-xs font-bold text-success">
                  {j.match}%
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {j.skills.map((s) => (
                  <SkillPill key={s}>{s}</SkillPill>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
