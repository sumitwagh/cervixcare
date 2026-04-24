import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/auth";
import logo from "@/assets/logo.svg";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate({ to: "/dashboard" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--gradient-health)] px-4 py-10">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elevated)] lg:grid-cols-2">
        {/* Brand panel */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-[oklch(0.32_0.09_245)] to-[oklch(0.22_0.06_250)] p-10 text-white lg:flex">
          <div>
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="" className="h-8 w-auto" />
              <div className="leading-tight">
                <p className="text-base font-semibold">CervixCare</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/60">HPV Screening Suite</p>
              </div>
            </div>
            <p className="mt-12 text-3xl font-semibold leading-tight">
              Screen earlier.<br />Protect more women.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              A guided workflow for nurses to capture intake, recommend the right test, track samples to the lab, and act on results — all in one place.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">HIPAA-aligned · End-to-end encrypted</p>
                  <p className="text-xs text-white/60">Patient data stays inside your facility.</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div>
                <p className="text-xl font-semibold">1,284</p>
                <p className="mt-0.5 text-white/60">Patients</p>
              </div>
              <div>
                <p className="text-xl font-semibold">412</p>
                <p className="mt-0.5 text-white/60">Results</p>
              </div>
              <div>
                <p className="text-xl font-semibold">98.6%</p>
                <p className="mt-0.5 text-white/60">Follow-up</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="mt-6 lg:mt-0">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[26px]">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in to continue your screening rounds.
            </p>
          </div>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Work email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-base"
                autoComplete="email"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button type="button" className="text-xs font-medium text-primary hover:underline">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pr-11 text-base"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-muted-foreground hover:bg-secondary"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" disabled={loading} className="h-12 w-full text-base font-medium">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Login"}
            </Button>

            <div className="rounded-xl border border-dashed border-border bg-secondary/40 px-3.5 py-3 text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">Demo credentials are prefilled</p>
              <p className="mt-0.5">Just click <span className="font-medium text-foreground">Login</span> to continue.</p>
            </div>
          </form>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            By continuing you agree to CervixCare's clinical use policy.
          </p>
        </div>
      </div>
    </div>
  );
}
