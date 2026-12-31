import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { applications as seed, statusOrder, type Application, type AppStatus } from "@/data/careerpilot";

export const Route = createFileRoute("/app/applications")({
  head: () => ({
    meta: [
      { title: "Application Tracker — CareerPilot" },
      { name: "description", content: "Track every job application and its status." },
      { property: "og:title", content: "Application Tracker — CareerPilot" },
      { property: "og:description", content: "Track every job application and its status." },
    ],
  }),
  component: Applications,
});

function Applications() {
  const [items, setItems] = useState<Application[]>(seed);
  const [filter, setFilter] = useState<AppStatus | "All">("All");
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");

  const add = () => {
    if (!company || !title) {
      toast.error("Enter company and job title");
      return;
    }
    setItems((p) => [
      { id: String(p.length + 100), company, title, location: "—", date: "Today", url: "", notes: "", status: "Applied" },
      ...p,
    ]);
    setCompany("");
    setTitle("");
    toast.success("Application added");
  };

  const shown = filter === "All" ? items : items.filter((a) => a.status === filter);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Tracker" title="Applications" description="Keep every opportunity organised in one place." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {statusOrder.map((s) => (
          <div key={s} className="card-surface rounded-2xl p-4">
            <p className="text-xs text-muted-foreground">{s}</p>
            <p className="font-display text-2xl font-bold">{items.filter((a) => a.status === s).length}</p>
          </div>
        ))}
      </div>
      <section className="card-surface flex flex-col gap-3 rounded-2xl p-4 sm:flex-row">
        <Input placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
        <Input placeholder="Job title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Button variant="brand" onClick={add}><Plus className="h-4 w-4" /> Add</Button>
      </section>
      <div className="flex flex-wrap gap-2">
        {(["All", ...statusOrder] as const).map((s) => (
          <Button key={s} size="sm" variant={filter === s ? "brand" : "outline"} onClick={() => setFilter(s)}>{s}</Button>
        ))}
      </div>
      <section className="card-surface overflow-x-auto rounded-2xl">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr><th className="p-4">Company</th><th className="p-4">Role</th><th className="p-4">Date</th><th className="p-4">Status</th><th className="p-4" /></tr>
          </thead>
          <tbody>
            {shown.map((a) => (
              <tr key={a.id} className="border-t border-border">
                <td className="p-4 font-medium">{a.company}<p className="text-xs text-muted-foreground">{a.location}</p></td>
                <td className="p-4">{a.title}</td>
                <td className="p-4 text-muted-foreground">{a.date}</td>
                <td className="p-4">
                  <select
                    className="rounded-lg border border-border bg-background px-2 py-1 text-xs"
                    value={a.status}
                    onChange={(e) => {
                      const status = e.target.value as AppStatus;
                      setItems((p) => p.map((x) => (x.id === a.id ? { ...x, status } : x)));
                      toast.success(`${a.company} moved to ${status}`);
                    }}
                  >
                    {statusOrder.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <StatusBadge status={a.status} className="ml-2 hidden md:inline-flex" />
                </td>
                <td className="p-4 text-right">
                  <Button size="icon" variant="ghost" aria-label="Delete" onClick={() => { setItems((p) => p.filter((x) => x.id !== a.id)); toast("Application removed"); }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
