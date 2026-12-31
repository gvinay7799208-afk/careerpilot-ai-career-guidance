import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/PageHeader";
import { SkillPill } from "@/components/SkillPill";
import { currentSkills, user } from "@/data/careerpilot";

export const Route = createFileRoute("/app/profile")({
  head: () => ({
    meta: [
      { title: "Your Profile — CareerPilot" },
      { name: "description", content: "Manage your personal and career details." },
      { property: "og:title", content: "Your Profile — CareerPilot" },
      { property: "og:description", content: "Manage your personal and career details." },
    ],
  }),
  component: Profile,
});

const fields: [string, string][] = [
  ["Full name", user.name], ["Email", user.email], ["Target role", user.targetRole],
  ["Experience", user.experienceLevel], ["Education", user.education], ["Location", user.location],
  ["LinkedIn", user.linkedin], ["GitHub", user.github],
];

function Profile() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Account" title="Profile" description="Keep your details up to date for better matches." />
      <section className="card-surface flex items-center gap-4 rounded-2xl p-6">
        <div className="gradient-brand flex h-16 w-16 items-center justify-center rounded-full font-display text-xl font-bold text-primary-foreground">RG</div>
        <div>
          <h2 className="font-display text-lg font-semibold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.goal}</p>
        </div>
      </section>
      <form
        className="card-surface grid gap-4 rounded-2xl p-6 sm:grid-cols-2"
        onSubmit={(e) => { e.preventDefault(); toast.success("Profile saved"); }}
      >
        {fields.map(([l, v]) => (
          <div key={l} className="space-y-1.5">
            <Label>{l}</Label>
            <Input defaultValue={v} />
          </div>
        ))}
        <div className="sm:col-span-2">
          <Label>Skills</Label>
          <div className="mt-2 flex flex-wrap gap-1.5">{currentSkills.map((s) => <SkillPill key={s} tone="brand">{s}</SkillPill>)}</div>
        </div>
        <div className="sm:col-span-2"><Button variant="brand" type="submit">Save changes</Button></div>
      </form>
    </div>
  );
}
