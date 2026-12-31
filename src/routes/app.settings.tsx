import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/app/settings")({
  head: () => ({
    meta: [
      { title: "Settings — CareerPilot" },
      { name: "description", content: "Notification and privacy preferences." },
      { property: "og:title", content: "Settings — CareerPilot" },
      { property: "og:description", content: "Notification and privacy preferences." },
    ],
  }),
  component: Settings,
});

const prefs = [
  ["Email notifications", "Get updates on applications and new matches.", true],
  ["Weekly career report", "A summary of your progress every Monday.", true],
  ["Job alerts", "Be notified when a job matches 85%+.", false],
  ["Public profile", "Let recruiters discover your profile.", false],
] as const;

function Settings() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Preferences" title="Settings" />
      <section className="card-surface divide-y divide-border rounded-2xl">
        {prefs.map(([t, d, on]) => (
          <div key={t} className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="font-medium">{t}</p>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
            <Switch defaultChecked={on} onCheckedChange={(v) => toast.success(`${t} ${v ? "on" : "off"}`)} />
          </div>
        ))}
      </section>
      <section className="card-surface flex items-center justify-between gap-4 rounded-2xl p-5">
        <div>
          <p className="font-medium text-destructive">Delete account</p>
          <p className="text-sm text-muted-foreground">Permanently remove your data.</p>
        </div>
        <Button variant="destructive" onClick={() => toast.error("Demo mode: account not deleted")}>Delete</Button>
      </section>
    </div>
  );
}
