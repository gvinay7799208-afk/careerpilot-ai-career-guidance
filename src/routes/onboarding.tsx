import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Logo } from "@/components/Logo";
import { MeterBar } from "@/components/MeterBar";
import { SkillPill } from "@/components/SkillPill";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Onboarding — CareerPilot" },
      {
        name: "description",
        content: "Tell CareerPilot your target role and skills to personalise your dashboard.",
      },
      { property: "og:title", content: "Onboarding — CareerPilot" },
      {
        property: "og:description",
        content: "Tell CareerPilot your target role and skills to personalise your dashboard.",
      },
    ],
  }),
  component: Onboarding,
});

const roles = [
  "Data Scientist",
  "Data Analyst",
  "Java Developer",
  "Full Stack Developer",
  "Software Engineer",
  "AI/ML Engineer",
  "Other",
];

const levels = ["Student", "Fresher (0–1 years)", "1–3 years", "3+ years"];
const skillOptions = ["Java", "Python", "JavaScript", "React", "SQL", "Spring Boot", "HTML", "CSS", "Git", "AWS", "Docker"];

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [level, setLevel] = useState("");
  const [education, setEducation] = useState("");
  const [goal, setGoal] = useState("");

  const steps = ["Target role", "Your skills", "Experience & education", "Career goal"];
  const canContinue = [!!role, skills.length > 0, !!level && education.trim().length > 2, goal.trim().length > 5][step];

  function next() {
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
      return;
    }
    toast.success("Dashboard personalised for " + role);
    navigate({ to: "/app" });
  }

  return (
    <div className="grid-glow min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Logo />
        <div className="card-surface mt-6 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Step {step + 1} of {steps.length}
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{steps[step]}</h1>
          <MeterBar value={((step + 1) / steps.length) * 100} className="mt-5" />

          <div className="mt-8 space-y-6">
            {step === 0 ? (
              <div>
                <p className="text-sm text-muted-foreground">What role are you targeting?</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {roles.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors",
                        role === r
                          ? "border-primary bg-accent text-accent-foreground"
                          : "border-border bg-card hover:bg-secondary",
                      )}
                    >
                      {r}
                      {role === r ? <Check className="size-4 text-primary" /> : null}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div>
                <p className="text-sm text-muted-foreground">
                  Select the skills you already have. You can refine these later.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skillOptions.map((s) => {
                    const active = skills.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() =>
                          setSkills((cur) => (active ? cur.filter((x) => x !== s) : [...cur, s]))
                        }
                        className="cursor-pointer"
                        aria-pressed={active}
                      >
                        <SkillPill tone={active ? "brand" : "neutral"}>{s}</SkillPill>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-5">
                <div>
                  <Label>Experience level</Label>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {levels.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setLevel(l)}
                        className={cn(
                          "rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors",
                          level === l
                            ? "border-primary bg-accent text-accent-foreground"
                            : "border-border bg-card hover:bg-secondary",
                        )}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="education">Education</Label>
                  <Input
                    id="education"
                    placeholder="B.Tech Computer Science, JNTU Hyderabad, 2026"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                  />
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-2">
                <Label htmlFor="goal">Career goal</Label>
                <Textarea
                  id="goal"
                  rows={4}
                  placeholder="Join a product company as a full stack developer within six months."
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
              </div>
            ) : null}
          </div>

          <div className="mt-8 flex items-center justify-between gap-3">
            <Button
              variant="ghost"
              onClick={() => (step === 0 ? navigate({ to: "/signup" }) : setStep((s) => s - 1))}
            >
              <ArrowLeft className="size-4" /> Back
            </Button>
            <Button variant="brand" onClick={next} disabled={!canContinue}>
              {step === steps.length - 1 ? "Go to dashboard" : "Continue"}
              <ArrowRight className="size-4" />
            </Button>
          </div>
          {!canContinue ? (
            <p className="mt-3 text-right text-xs text-muted-foreground">
              Make a selection to continue.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
