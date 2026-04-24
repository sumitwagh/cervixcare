import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, ClipboardCheck, Eye, FlaskConical, Mail, Microscope, Package, Send, Truck } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/tracking")({
  component: TrackingPage,
});

const stages = [
  { label: "Test Ordered", icon: ClipboardCheck, time: "Today · 09:14", note: "Order #HPV-204821 created" },
  { label: "Sample Collected", icon: Package, time: "Today · 09:42", note: "Self-collected swab logged" },
  { label: "Sent to Lab", icon: Truck, time: "Today · 11:20", note: "Pickup by PathLab North · Trk #LN-77321" },
  { label: "Results Pending", icon: Microscope, time: "ETA Apr 26", note: "Estimated turnaround 48–72h" },
  { label: "Results Received", icon: FlaskConical, time: "—", note: "Awaiting" },
];

const currentStage = 2; // index of current

function TrackingPage() {
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Test tracking"
        description="Order #HPV-204821"
        actions={
          <>
            <Button variant="outline" size="sm"><Mail className="mr-1.5 h-4 w-4" /> Notify patient</Button>
            <Button size="sm"><Send className="mr-1.5 h-4 w-4" /> Mark as sent</Button>
          </>
        }
      />

      {/* Patient summary */}
      <div className="mb-5 grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:grid-cols-4">
        <div className="flex items-center gap-3 sm:col-span-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-base font-semibold text-primary">IM</span>
          <div>
            <p className="text-base font-semibold text-foreground">Isabella Moreau</p>
            <p className="text-xs text-muted-foreground">MRN-10502 · 36y · Block C</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Test type</p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">HPV Self-Test</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Risk level</p>
          <Badge className="mt-0.5 border-0 bg-[oklch(0.96_0.05_85)] text-[oklch(0.5_0.12_75)]">Moderate</Badge>
        </div>
      </div>

      {/* Timeline */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-7">
        <ol className="relative space-y-6">
          {/* vertical line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" aria-hidden />
          {stages.map((s, i) => {
            const Icon = s.icon;
            const done = i < currentStage;
            const active = i === currentStage;
            return (
              <li key={s.label} className="relative flex gap-4">
                <div
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-card ${
                    done
                      ? "bg-[oklch(0.55_0.14_155)] text-white"
                      : active
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <div className={`flex-1 rounded-xl border p-4 ${active ? "border-primary/40 bg-primary-soft/50" : "border-border bg-background"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`text-sm font-semibold ${active || done ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</p>
                    <span className="text-[11px] text-muted-foreground">{s.time}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
                  {active && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" className="h-8"><Eye className="mr-1.5 h-3.5 w-3.5" /> View details</Button>
                      <Button size="sm" className="h-8" onClick={() => navigate({ to: "/results" })}>Update status</Button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
