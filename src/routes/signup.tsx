import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/AuthShell";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create your account — CareerPilot" },
      {
        name: "description",
        content: "Create a free CareerPilot account and get your resume score in minutes.",
      },
      { property: "og:title", content: "Create your account — CareerPilot" },
      {
        property: "og:description",
        content: "Create a free CareerPilot account and get your resume score in minutes.",
      },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next["name"] = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next["email"] = "Enter a valid email address.";
    if (form.password.length < 6) next["password"] = "Use at least 6 characters.";
    if (form.confirm !== form.password) next["confirm"] = "Passwords do not match.";

    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      toast.success("Account created. Let's personalise your dashboard.");
      navigate({ to: "/onboarding" });
    }, 600);
  }

  const fields = [
    { id: "name", label: "Full Name", type: "text", placeholder: "Ramadevi Gaddam" },
    { id: "email", label: "Email", type: "email", placeholder: "you@college.edu" },
    { id: "password", label: "Password", type: "password", placeholder: "••••••••" },
    { id: "confirm", label: "Confirm Password", type: "password", placeholder: "••••••••" },
  ] as const;

  return (
    <AuthShell
      title="Create your CareerPilot account"
      subtitle="Free for students. Build a resume, score it and track every application."
    >
      <form onSubmit={submit} className="space-y-4" noValidate>
        {fields.map((f) => (
          <div key={f.id} className="space-y-2">
            <Label htmlFor={f.id}>{f.label}</Label>
            <Input
              id={f.id}
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.id]}
              onChange={set(f.id)}
              aria-invalid={!!errors[f.id]}
            />
            {errors[f.id] ? <p className="text-xs text-destructive">{errors[f.id]}</p> : null}
          </div>
        ))}
        <Button type="submit" variant="brand" size="lg" className="w-full" disabled={loading}>
          {loading ? "Creating account…" : "Create Account"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </AuthShell>
  );
}
