import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { SkillPill } from "@/components/SkillPill";
import { recommendedJobs } from "@/data/careerpilot";

export const Route = createFileRoute("/app/recommendations")({
  head: () => ({
    meta: [
      { title: "Job Recommendations — CareerPilot" },
      { name: "description", content: "Jobs matched to your skills and target role." },
      { property: "og:title", content: "Job Recommendations — CareerPilot" },
      { property: "og:description", content: "Jobs matched to your skills and target role." },
    ],
  }),
  component: Recommendations,
});

function Recommendations() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="For you" title="Recommended Jobs" description="Roles picked for your profile, ranked by match score." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {recommendedJobs.map((j) => (
          <article key={j.title + j.company} className="card-surface hover-lift flex flex-col rounded-2xl p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display font-semibold">{j.title}</h3>
                <p className="text-sm text-muted-foreground">{j.company}</p>
              </div>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{j.match}%</span>
            </div>
            <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{j.location}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {j.skills.map((s) => <SkillPill key={s}>{s}</SkillPill>)}
            </div>
            <div className="mt-auto flex gap-2 pt-4">
              <Button size="sm" variant="brand" onClick={() => toast.success(`Applied to ${j.company}`)}>Apply</Button>
              <Button size="sm" variant="outline" onClick={() => toast("Saved for later")}>Save</Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
