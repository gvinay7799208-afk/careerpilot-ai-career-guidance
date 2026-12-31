import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/PageHeader";
import { SkillPill } from "@/components/SkillPill";
import { currentSkills, roleRequirements, skillGaps, targetRoles } from "@/data/careerpilot";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/skill-gap")({
  head: () => ({
    meta: [
      { title: "Skill Gap Analyzer — CareerPilot" },
      {
        name: "description",
        content: "Compare your skills with the requirements of your target role and close the gap.",
      },
      { property: "og:title", content: "Skill Gap Analyzer — CareerPilot" },
      {
        property: "og:description",
        content: "Compare your skills with the requirements of your target role.",
      },
    ],
  }),
  component: SkillGap,
});

function SkillGap() {
  const [role, setRole] = useState("Java Full Stack Developer");
  const required = roleRequirements[role] ?? [];
  const gaps = useMemo(
    () => required.filter((s) => !currentSkills.includes(s)),
    [required],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Skill Gap"
        title="Skill Gap Analyzer"
        description="Pick the role you're targeting and see exactly which skills stand between you and it."
        action={
          <Button variant="brand" onClick={() => toast.success("Learning plan created for " + role)}>
            <GraduationCap className="size-4" /> Create My Learning Plan
          </Button>
        }
      />

      <section className="card-surface p-6">
        <label className="text-sm font-medium" htmlFor="target-role">
          Target Role
        </label>
        <div className="mt-2 max-w-md">
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger id="target-role">
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {targetRoles.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="card-surface p-6">
          <h2 className="font-display text-lg font-semibold">Your current skills</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {currentSkills.map((s) => (
              <SkillPill key={s} tone="match">
                {s}
              </SkillPill>
            ))}
          </div>
        </section>
        <section className="card-surface p-6">
          <h2 className="font-display text-lg font-semibold">Skills required</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {required.map((s) => (
              <SkillPill key={s} tone={currentSkills.includes(s) ? "match" : "missing"}>
                {s}
              </SkillPill>
            ))}
          </div>
        </section>
      </div>

      <section>
        <h2 className="font-display text-lg font-semibold">Skill gap</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {gaps.length} skill{gaps.length === 1 ? "" : "s"} to close for {role}
        </p>
        {gaps.length === 0 ? (
          <div className="card-surface mt-4 p-8 text-center text-sm text-muted-foreground">
            No gaps for this role. Focus on interview practice and project depth.
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gaps.map((skill) => {
              const detail = skillGaps.find((g) => g.skill === skill);
              const status = detail?.status ?? "Missing";
              const priority = detail?.priority ?? "Medium";
              return (
                <article key={skill} className="card-surface hover-lift p-5">
                  <h3 className="font-display font-semibold">{skill}</h3>
                  <dl className="mt-3 space-y-1.5 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-foreground">Status</dt>
                      <dd className="font-medium">{status}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-foreground">Priority</dt>
                      <dd>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-xs font-semibold",
                            priority === "High" && "bg-destructive/12 text-destructive",
                            priority === "Medium" && "bg-warning/18 text-warning",
                            priority === "Low" && "bg-info/12 text-info",
                          )}
                        >
                          {priority}
                        </span>
                      </dd>
                    </div>
                  </dl>
                  {detail?.note ? (
                    <p className="mt-3 text-xs text-muted-foreground">{detail.note}</p>
                  ) : (
                    <p className="mt-3 text-xs text-muted-foreground">
                      Add one project using {skill} to cover this requirement.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
