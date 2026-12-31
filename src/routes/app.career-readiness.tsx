import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ScoreRing } from "@/components/ScoreRing";
import { LabeledMeter } from "@/components/MeterBar";
import { readinessBreakdown, recommendedImprovements, scores } from "@/data/careerpilot";

export const Route = createFileRoute("/app/career-readiness")({
  head: () => ({
    meta: [
      { title: "Career Readiness — CareerPilot" },
      { name: "description", content: "See how ready you are for your target role." },
      { property: "og:title", content: "Career Readiness — CareerPilot" },
      { property: "og:description", content: "See how ready you are for your target role." },
    ],
  }),
  component: CareerReadiness,
});

function CareerReadiness() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Readiness" title="Career Readiness Score" description="A combined view of your resume, skills, projects and job compatibility." />
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card-surface flex flex-col items-center justify-center rounded-2xl p-6">
          <ScoreRing value={scores.readiness} size={200} label="Career Ready" />
          <p className="mt-4 text-center text-sm text-muted-foreground">You're on track. Close a few gaps to reach 90%+.</p>
        </section>
        <section className="card-surface space-y-4 rounded-2xl p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold">Breakdown</h2>
          {readinessBreakdown.map((b, i) => (
            <LabeledMeter key={b.label} label={b.label} value={b.value} delay={i * 80} />
          ))}
        </section>
      </div>
      <section className="card-surface rounded-2xl p-6">
        <h2 className="font-display text-lg font-semibold">Recommended improvements</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {recommendedImprovements.map((r) => (
            <li key={r} className="flex items-start gap-2 rounded-xl bg-muted/50 p-3 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {r}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
