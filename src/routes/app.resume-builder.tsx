import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Download, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/PageHeader";
import { SkillPill } from "@/components/SkillPill";
import { MeterBar } from "@/components/MeterBar";
import { resumeDraft } from "@/data/careerpilot";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/resume-builder")({
  head: () => ({
    meta: [
      { title: "Resume Builder — CareerPilot" },
      {
        name: "description",
        content:
          "Build an ATS-friendly resume step by step with a live preview and PDF download.",
      },
      { property: "og:title", content: "Resume Builder — CareerPilot" },
      {
        property: "og:description",
        content: "Build an ATS-friendly resume step by step with a live preview.",
      },
    ],
  }),
  component: ResumeBuilder,
});

const steps = [
  "Personal Information",
  "Education",
  "Skills",
  "Projects",
  "Certifications",
  "Achievements",
  "Resume Preview",
];

function ResumeBuilder() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(resumeDraft);
  const [skillInput, setSkillInput] = useState("");

  const setField = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  function saveAndContinue() {
    if (step === 0 && (!data.fullName.trim() || !/^\S+@\S+\.\S+$/.test(data.email))) {
      toast.error("Add your full name and a valid email before continuing.");
      return;
    }
    toast.success(`${steps[step]} saved`);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Resume Builder"
        title="Build a resume recruiters finish reading"
        description="Fill in each section. The preview on the right updates as you type."
        action={
          <Button variant="brand" onClick={() => toast.success("Resume exported as PDF")}>
            <Download className="size-4" /> Download Resume as PDF
          </Button>
        }
      />

      <div className="card-surface p-4">
        <div className="flex flex-wrap gap-2">
          {steps.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(i)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                i === step
                  ? "border-primary bg-accent text-accent-foreground"
                  : i < step
                    ? "border-success/30 bg-success/10 text-success"
                    : "border-border bg-card text-muted-foreground hover:bg-secondary",
              )}
            >
              {i < step ? <Check className="size-3.5" /> : <span>{i + 1}</span>}
              {s}
            </button>
          ))}
        </div>
        <MeterBar value={((step + 1) / steps.length) * 100} className="mt-4" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section className="card-surface p-6">
          <h2 className="font-display text-lg font-semibold">{steps[step]}</h2>

          <div className="mt-5 space-y-4">
            {step === 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ["fullName", "Full Name"],
                    ["email", "Email"],
                    ["phone", "Phone"],
                    ["location", "Location"],
                    ["linkedin", "LinkedIn"],
                    ["github", "GitHub"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-2">
                    <Label htmlFor={key}>{label}</Label>
                    <Input id={key} value={data[key]} onChange={setField(key)} />
                  </div>
                ))}
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="objective">Career Objective</Label>
                  <Textarea id="objective" rows={4} value={data.objective} onChange={setField("objective")} />
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-4">
                {data.education.map((ed, i) => (
                  <div key={i} className="rounded-xl border border-border bg-surface p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input
                        value={ed.degree}
                        aria-label="Degree"
                        onChange={(e) =>
                          setData((d) => {
                            const education = [...d.education];
                            education[i] = { ...education[i]!, degree: e.target.value };
                            return { ...d, education };
                          })
                        }
                      />
                      <Input
                        value={ed.school}
                        aria-label="Institution"
                        onChange={(e) =>
                          setData((d) => {
                            const education = [...d.education];
                            education[i] = { ...education[i]!, school: e.target.value };
                            return { ...d, education };
                          })
                        }
                      />
                      <Input value={ed.year} aria-label="Years" readOnly />
                      <Input value={ed.score} aria-label="Score" readOnly />
                    </div>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={() =>
                    setData((d) => ({
                      ...d,
                      education: [
                        ...d.education,
                        { degree: "New qualification", school: "Institution", year: "Year", score: "Score" },
                      ],
                    }))
                  }
                >
                  <Plus className="size-4" /> Add education
                </Button>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((s) => (
                    <span key={s} className="inline-flex items-center gap-1.5">
                      <SkillPill tone="brand">{s}</SkillPill>
                      <button
                        type="button"
                        aria-label={`Remove ${s}`}
                        onClick={() => setData((d) => ({ ...d, skills: d.skills.filter((x) => x !== s) }))}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a technical skill"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                  />
                  <Button
                    variant="softBrand"
                    onClick={() => {
                      const v = skillInput.trim();
                      if (!v) return;
                      setData((d) => ({ ...d, skills: [...new Set([...d.skills, v])] }));
                      setSkillInput("");
                    }}
                  >
                    Add
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                {data.projects.map((p, i) => (
                  <div key={i} className="space-y-3 rounded-xl border border-border bg-surface p-4">
                    <Input value={p.name} aria-label="Project name" readOnly />
                    <Input value={p.stack} aria-label="Tech stack" readOnly />
                    <Textarea
                      rows={3}
                      value={p.detail}
                      aria-label="Project description"
                      onChange={(e) =>
                        setData((d) => {
                          const projects = [...d.projects];
                          projects[i] = { ...projects[i]!, detail: e.target.value };
                          return { ...d, projects };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            ) : null}

            {step === 4 ? (
              <div className="space-y-3">
                {data.certifications.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold">{c.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.issuer} · {c.year}
                      </p>
                    </div>
                    <SkillPill tone="match">Verified</SkillPill>
                  </div>
                ))}
                <p className="text-xs text-muted-foreground">
                  Tip: adding one cloud certification lifts your readiness score by about 8 points.
                </p>
              </div>
            ) : null}

            {step === 5 ? (
              <ul className="space-y-3">
                {data.achievements.map((a) => (
                  <li key={a} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-success" />
                    {a}
                  </li>
                ))}
              </ul>
            ) : null}

            {step === 6 ? (
              <div className="rounded-xl border border-border bg-surface p-4 text-sm text-muted-foreground">
                Everything looks good. Review the preview on the right, then download your resume as
                a PDF.
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button variant="brand" onClick={saveAndContinue}>
                Save &amp; Continue
              </Button>
            ) : (
              <Button variant="brand" onClick={() => toast.success("Resume exported as PDF")}>
                <Download className="size-4" /> Download PDF
              </Button>
            )}
          </div>
        </section>

        {/* Live preview */}
        <section className="card-surface p-6 lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Live preview</p>
          <div className="mt-4 rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">{data.fullName || "Your Name"}</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {[data.email, data.phone, data.location].filter(Boolean).join(" · ")}
            </p>
            <p className="text-xs text-muted-foreground">
              {[data.linkedin, data.github].filter(Boolean).join(" · ")}
            </p>

            <Section title="Objective">
              <p className="text-xs leading-relaxed text-muted-foreground">{data.objective}</p>
            </Section>

            <Section title="Education">
              {data.education.map((ed, i) => (
                <div key={i} className="mb-2">
                  <p className="text-xs font-semibold">{ed.degree}</p>
                  <p className="text-xs text-muted-foreground">
                    {ed.school} · {ed.year} · {ed.score}
                  </p>
                </div>
              ))}
            </Section>

            <Section title="Technical Skills">
              <p className="text-xs text-muted-foreground">{data.skills.join(" · ")}</p>
            </Section>

            <Section title="Projects">
              {data.projects.map((p) => (
                <div key={p.name} className="mb-2">
                  <p className="text-xs font-semibold">
                    {p.name} <span className="font-normal text-muted-foreground">— {p.stack}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{p.detail}</p>
                </div>
              ))}
            </Section>

            <Section title="Certifications">
              {data.certifications.map((c) => (
                <p key={c.name} className="text-xs text-muted-foreground">
                  {c.name} — {c.issuer}, {c.year}
                </p>
              ))}
            </Section>

            <Section title="Achievements">
              <ul className="list-disc pl-4">
                {data.achievements.map((a) => (
                  <li key={a} className="text-xs text-muted-foreground">
                    {a}
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <h3 className="border-b border-border pb-1 font-display text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary">
        {title}
      </h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}
