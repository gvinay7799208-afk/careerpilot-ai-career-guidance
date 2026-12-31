import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  FileText,
  GaugeCircle,
  Kanban,
  Menu,
  ScanSearch,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { ScoreRing } from "@/components/ScoreRing";
import { LabeledMeter } from "@/components/MeterBar";
import { SkillPill } from "@/components/SkillPill";
import { BRAND, scores } from "@/data/careerpilot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerPilot — Build your resume, close your skill gap" },
      {
        name: "description",
        content:
          "CareerPilot analyses your resume, matches it to jobs, finds missing skills and scores your career readiness. Built for students and job seekers.",
      },
      { property: "og:title", content: "CareerPilot — AI Career & Resume Assistant" },
      {
        property: "og:description",
        content: "Your AI-powered path from resume to career.",
      },
    ],
  }),
  component: Landing,
});

const navLinks = [
  { label: "Home", to: "/" as const },
  { label: "Resume Builder", to: "/app/resume-builder" as const },
  { label: "Resume Analyzer", to: "/app/resume-analyzer" as const },
  { label: "Job Matching", to: "/app/job-matching" as const },
  { label: "Skill Gap", to: "/app/skill-gap" as const },
  { label: "Career Tracker", to: "/app/applications" as const },
];

const features = [
  {
    icon: FileText,
    title: "Resume Builder",
    body: "Create a professional resume from your personal information, education, technical skills, projects, certifications and achievements.",
  },
  {
    icon: ScanSearch,
    title: "AI Resume Analyzer",
    body: "Score resume quality and surface incomplete sections, formatting problems and concrete improvement areas.",
  },
  {
    icon: Target,
    title: "Job Matching",
    body: "Compare your resume against any job description and get a job match score with matched and missing skills.",
  },
  {
    icon: BarChart3,
    title: "Skill Gap Analyzer",
    body: "See exactly which skills your target role requires that your resume is missing, ranked by priority.",
  },
  {
    icon: GaugeCircle,
    title: "Career Readiness",
    body: "One score built from resume quality, skills, projects, certifications and job compatibility.",
  },
  {
    icon: Kanban,
    title: "Application Tracker",
    body: "Move every application through Applied, Shortlisted, Interview, Selected and Rejected on one board.",
  },
];

const steps = [
  { title: "Build or upload", body: "Start from the guided builder or upload an existing PDF or DOCX resume." },
  { title: "Analyse and match", body: "Get a resume score, a job match score and your missing skills in seconds." },
  { title: "Close the gap", body: "Follow a personalised plan and track every application to an offer." },
];

function Landing() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 glass">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 sm:flex">
            <Button variant="ghost" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button variant="brand" asChild>
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
        {open ? (
          <div className="border-t border-border bg-card px-4 py-3 sm:hidden">
            <nav className="flex flex-col">
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button variant="brand" className="flex-1" asChild>
                <Link to="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        {/* Hero */}
        <section className="grid-glow relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                <Sparkles className="size-3.5" /> {BRAND.tagline}
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
                Build Your Resume.{" "}
                <span className="text-gradient">Discover Your Skills Gap.</span> Land Your Next
                Opportunity.
              </h1>
              <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
                CareerPilot uses intelligent resume analysis and job matching to help students and
                job seekers create better resumes, identify missing skills, and improve career
                readiness.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" variant="brand" asChild>
                  <Link to="/app/resume-builder">
                    Start Building My Resume <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/app/resume-analyzer">Analyze My Resume</Link>
                </Button>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
                {[
                  ["12k+", "Resumes scored"],
                  ["340+", "Roles mapped"],
                  ["4.8/5", "Student rating"],
                ].map(([v, k]) => (
                  <div key={k}>
                    <dt className="font-display text-2xl font-bold">{v}</dt>
                    <dd className="text-xs text-muted-foreground">{k}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Dashboard preview */}
            <div className="card-surface relative p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Live preview
                  </p>
                  <h2 className="font-display text-lg font-bold">Your career dashboard</h2>
                </div>
                <span className="rounded-full bg-success/12 px-2.5 py-1 text-xs font-semibold text-success">
                  Updated today
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  ["Resume Score", `${scores.resume}%`],
                  ["Job Match", `${scores.jobMatch}%`],
                  ["Career Readiness", `${scores.readiness}%`],
                  ["Missing Skills", `${scores.missingSkills}`],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-border bg-surface p-4">
                    <p className="text-xs font-medium text-muted-foreground">{label}</p>
                    <p className="mt-1 font-display text-2xl font-bold">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col items-center gap-5 rounded-xl border border-border bg-surface p-5 sm:flex-row">
                <ScoreRing value={scores.readiness} size={132} label="Readiness" />
                <div className="w-full space-y-3">
                  <LabeledMeter label="Skills" value={72} />
                  <LabeledMeter label="Projects" value={80} delay={120} />
                  <LabeledMeter label="Certifications" value={65} delay={240} />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <SkillPill tone="match">Java</SkillPill>
                <SkillPill tone="match">React</SkillPill>
                <SkillPill tone="missing">Docker</SkillPill>
                <SkillPill tone="missing">AWS</SkillPill>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Everything in one place
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Six tools that move you from draft resume to signed offer
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <article key={f.title} className="card-surface hover-lift p-6">
                <span className="gradient-soft inline-flex size-11 items-center justify-center rounded-xl text-primary">
                  <f.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-border bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">How CareerPilot works</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((s, i) => (
                <div key={s.title} className="card-surface p-6">
                  <span className="gradient-brand inline-flex size-9 items-center justify-center rounded-full font-display text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="gradient-brand relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12">
            <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
              Ready to see your career readiness score?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
              Create your free account, finish a three-minute onboarding and get a personalised
              dashboard with your resume score, job matches and skill gap.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="onBrand" asChild>
                <Link to="/signup">Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outlineOnBrand" asChild>
                <Link to="/app">Explore the dashboard</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-primary-foreground/85">
              {["No credit card", "Student friendly", "ATS-ready resumes"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">{BRAND.tagline}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {navLinks.slice(1).map((l) => (
              <Link key={l.label} to={l.to} className="text-muted-foreground hover:text-foreground">
                {l.label}
              </Link>
            ))}
            <Link to="/app/recommendations" className="text-muted-foreground hover:text-foreground">
              Recommendations
            </Link>
            <Link to="/app/career-readiness" className="text-muted-foreground hover:text-foreground">
              Career Readiness
            </Link>
            <Link to="/login" className="text-muted-foreground hover:text-foreground">
              Login
            </Link>
          </nav>
        </div>
        <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
          <Briefcase className="mr-1.5 inline size-3.5" />© {new Date().getFullYear()} CareerPilot.
          Built for students, graduates and job seekers.
        </div>
      </footer>
    </div>
  );
}
