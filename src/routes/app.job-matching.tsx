import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Target } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/PageHeader";
import { ScoreRing } from "@/components/ScoreRing";
import { LabeledMeter } from "@/components/MeterBar";
import { SkillPill } from "@/components/SkillPill";
import { jobMatchBreakdown, matchedSkills, missingSkills, scores } from "@/data/careerpilot";

export const Route = createFileRoute("/app/job-matching")({
  head: () => ({
    meta: [
      { title: "Job Matching — CareerPilot" },
      {
        name: "description",
        content: "Paste a job description and get a match score with matched and missing skills.",
      },
      { property: "og:title", content: "Job Matching — CareerPilot" },
      {
        property: "og:description",
        content: "Paste a job description and get a match score with matched and missing skills.",
      },
    ],
  }),
  component: JobMatching,
});

const sampleJD = `Java Full Stack Developer — Zoho (Chennai)

We are hiring a Java Full Stack Developer to build and maintain customer-facing web applications.

Requirements:
- Strong Java fundamentals and hands-on Spring Boot experience
- REST API design, MySQL, Git
- React for frontend development
- Familiarity with Docker, AWS and Kubernetes is a plus
- Bachelor's degree in Computer Science or related field`;

function JobMatching() {
  const [jd, setJd] = useState(sampleJD);
  const [state, setState] = useState<"idle" | "loading" | "done">("done");

  function run() {
    if (jd.trim().length < 60) {
      toast.error("Paste a fuller job description for an accurate match.");
      return;
    }
    setState("loading");
    window.setTimeout(() => {
      setState("done");
      toast.success(`Job match score: ${scores.jobMatch}%`);
    }, 900);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Job Matching"
        title="Match your resume to any job description"
        description="We compare skills, experience and education against the posting and show where you fall short."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <section className="card-surface p-6">
          <h2 className="font-display text-lg font-semibold">Job description</h2>
          <Textarea
            rows={16}
            className="mt-4 font-mono text-xs"
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            aria-label="Job description"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="brand" onClick={run} disabled={state === "loading"}>
              {state === "loading" ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Matching…
                </>
              ) : (
                <>
                  <Target className="size-4" /> Calculate match score
                </>
              )}
            </Button>
            <Button variant="outline" onClick={() => setJd("")}>
              Clear
            </Button>
          </div>
        </section>

        <section className="card-surface p-6">
          {state === "loading" ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="size-6 animate-spin text-primary" />
              <p className="text-sm">Comparing your resume with this posting…</p>
            </div>
          ) : jd.trim().length === 0 ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-2 text-center text-muted-foreground">
              <Target className="size-7" />
              <p className="text-sm font-medium">No job description yet</p>
              <p className="text-xs">Paste a posting on the left to see your match score.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col items-center">
                <ScoreRing value={scores.jobMatch} size={190} label="Job match" />
                <p className="mt-3 text-sm text-muted-foreground">
                  Strong fit — close two skills to reach 96%
                </p>
              </div>
              <div className="space-y-4">
                {jobMatchBreakdown.map((b, i) => (
                  <LabeledMeter key={b.label} label={b.label} value={b.value} delay={i * 100} />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="card-surface p-6">
          <h2 className="font-display text-lg font-semibold">Matched skills</h2>
          <p className="mt-1 text-sm text-muted-foreground">Already on your resume</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {matchedSkills.map((s) => (
              <SkillPill key={s} tone="match">
                {s}
              </SkillPill>
            ))}
          </div>
        </section>
        <section className="card-surface p-6">
          <h2 className="font-display text-lg font-semibold">Missing skills</h2>
          <p className="mt-1 text-sm text-muted-foreground">Required by this posting</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {missingSkills.map((s) => (
              <SkillPill key={s} tone="missing">
                {s}
              </SkillPill>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
