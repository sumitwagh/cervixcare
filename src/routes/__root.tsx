import { Outlet, Link, createRootRoute, HeadContent, Scripts, useRouter, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "@/lib/auth";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CervixCare — HPV Screening Suite" },
      { name: "description", content: "Workflow software for nurses and caregivers managing HPV screening, sample tracking, and results." },
      { property: "og:title", content: "CervixCare — HPV Screening Suite" },
      { name: "twitter:title", content: "CervixCare — HPV Screening Suite" },
      { property: "og:description", content: "Workflow software for nurses and caregivers managing HPV screening, sample tracking, and results." },
      { name: "twitter:description", content: "Workflow software for nurses and caregivers managing HPV screening, sample tracking, and results." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a3df10be-97af-4629-a00a-465d7daada52/id-preview-8322b9f8--fda9529b-4fef-4051-aaa1-a26fbc934fcb.lovable.app-1776953142378.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a3df10be-97af-4629-a00a-465d7daada52/id-preview-8322b9f8--fda9529b-4fef-4051-aaa1-a26fbc934fcb.lovable.app-1776953142378.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function AuthGate() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const location = useLocation();

  useEffect(() => {
    if (loading) return;
    const onLogin = location.pathname === "/login";
    const onIndex = location.pathname === "/";
    if (!user && !onLogin) {
      router.navigate({ to: "/login" });
    } else if (user && (onLogin || onIndex)) {
      router.navigate({ to: "/dashboard" });
    }
  }, [user, loading, location.pathname, router]);

  return <Outlet />;
}

function RootComponent() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}
