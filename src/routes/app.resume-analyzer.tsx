import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, FileUp, Lightbulb, Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/PageHeader";
import { ScoreRing } from "@/components/ScoreRing";
import { LabeledMeter } from "@/components/MeterBar";
import { aiSuggestions, improvementChecklist, resumeCategories, scores } from "@/data/careerpilot";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/resume-analyzer")({
  head: () => ({
    meta: [
      { title: "AI Resume Analyzer — CareerPilot" },
      {
        name: "description",
        content:
          "Upload a resume or paste its content to get a score across content, skills, projects and formatting.",
      },
      { property: "og:title", content: "AI Resume Analyzer — CareerPilot" },
      {
        property: "og:description",
        content: "Score your resume across content, skills, projects and formatting.",
      },
    ],
  }),
  component: Analyzer,
});

function Analyzer() {
  const [state, setState] = useState<"idle" | "loading" | "done">("done");
  const [fileName, setFileName] = useState("Ramadevi_Gaddam_Resume.pdf");
  const [manual, setManual] = useState("");
  const [checked, setChecked] = useState(improvementChecklist);

  function analyze(label: string) {
    setState("loading");
    window.setTimeout(() => {
      setState("done");
      toast.success(`${label} analysed — score ${scores.resume}/100`);
    }, 900);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Resume Analyzer"
        title="AI Resume Analyzer"
        description="We check completeness, formatting, keyword coverage and project impact, then tell you exactly what to fix."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <section className="card-surface p-6">
          <Tabs defaultValue="upload">
            <TabsList className="w-full">
              <TabsTrigger value="upload" className="flex-1">
                Upload resume
              </TabsTrigger>
              <TabsTrigger value="manual" className="flex-1">
                Enter manually
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="mt-5">
              <label
                htmlFor="resume-file"
                className="gradient-soft flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/30 px-6 py-10 text-center transition-colors hover:border-primary/60"
              >
                <FileUp className="size-7 text-primary" />
                <p className="mt-3 text-sm font-semibold">Drop your PDF or DOCX here</p>
                <p className="mt-1 text-xs text-muted-foreground">Maximum size 5 MB</p>
                <input
                  id="resume-file"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    setFileName(f.name);
                    analyze(f.name);
                  }}
                />
              </label>
              <p className="mt-3 text-xs text-muted-foreground">
                Last analysed file: <span className="font-medium text-foreground">{fileName}</span>
              </p>
              <Button
                variant="brand"
                className="mt-4 w-full"
                onClick={() => analyze(fileName)}
                disabled={state === "loading"}
              >
                {state === "loading" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Analysing…
                  </>
                ) : (
                  <>
                    <RefreshCw className="size-4" /> Re-run analysis
                  </>
                )}
              </Button>
            </TabsContent>

            <TabsContent value="manual" className="mt-5 space-y-3">
              <Textarea
                rows={10}
                placeholder="Paste your resume content here…"
                value={manual}
                onChange={(e) => setManual(e.target.value)}
              />
              <Button
                variant="brand"
                className="w-full"
                disabled={manual.trim().length < 40 || state === "loading"}
                onClick={() => analyze("Pasted resume")}
              >
                Analyze resume
              </Button>
              {manual.trim().length > 0 && manual.trim().length < 40 ? (
                <p className="text-xs text-destructive">Paste at least a few lines to analyse.</p>
              ) : null}
            </TabsContent>
          </Tabs>
        </section>

        <section className="card-surface p-6">
          {state === "loading" ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="size-6 animate-spin text-primary" />
              <p className="text-sm">Reading sections and scoring your resume…</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="text-center">
                <ScoreRing value={scores.resume} size={168} label="Resume score" suffix="/100" />
                <p className="mt-3 text-xs text-muted-foreground">Strong, with 3 quick wins left</p>
              </div>
              <div className="w-full space-y-4">
                {resumeCategories.map((c, i) => (
                  <LabeledMeter key={c.label} label={c.label} value={c.value} delay={i * 90} />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card-surface p-6">
          <h2 className="inline-flex items-center gap-2 font-display text-lg font-semibold">
            <Lightbulb className="size-5 text-primary" /> AI Suggestions
          </h2>
          <ul className="mt-4 space-y-3">
            {aiSuggestions.map((s) => (
              <li key={s} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm">
                <span className="gradient-brand mt-0.5 size-1.5 shrink-0 rounded-full" />
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section className="card-surface p-6">
          <h2 className="font-display text-lg font-semibold">Resume improvement checklist</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {checked.filter((c) => c.done).length} of {checked.length} complete
          </p>
          <ul className="mt-4 space-y-2">
            {checked.map((item, i) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() =>
                    setChecked((cur) =>
                      cur.map((c, idx) => (idx === i ? { ...c, done: !c.done } : c)),
                    )
                  }
                  className="flex w-full items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-left text-sm transition-colors hover:bg-secondary"
                  aria-pressed={item.done}
                >
                  <span
                    className={cn(
                      "inline-flex size-5 shrink-0 items-center justify-center rounded-full border",
                      item.done
                        ? "gradient-brand border-transparent text-primary-foreground"
                        : "border-border",
                    )}
                  >
                    {item.done ? <Check className="size-3" /> : null}
                  </span>
                  <span className={cn(item.done && "text-muted-foreground line-through")}>
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
