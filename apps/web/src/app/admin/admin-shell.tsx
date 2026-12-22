"use client";

import { brandTokens } from "@unspent/ui";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { createWebDataAccess } from "../../lib/webDataAccess";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/catalogue", label: "Catalogue" },
  { href: "/admin/questionnaire", label: "Questionnaire" },
  { href: "/admin/audit", label: "Audit" },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function guard() {
      if (pathname === "/admin/sign-in") {
        setReady(true);
        return;
      }

      try {
        const dataAccess = createWebDataAccess();
        const session = await dataAccess.auth.getSession();
        if (!session.ok || !session.data) {
          router.replace("/admin/sign-in");
          return;
        }

        const admin = await dataAccess.admin.isAdministrator(session.data.user.id);
        if (!admin.ok || !admin.data) {
          await dataAccess.auth.signOut();
          router.replace("/admin/sign-in");
          return;
        }

        if (!cancelled) {
          setReady(true);
        }
      } catch {
        if (!cancelled) {
          setError("The admin portal could not be opened. Try again.");
        }
      }
    }

    void guard();
    return () => {
      cancelled = true;
    };
  }, [pathname, router]);

  if (pathname === "/admin/sign-in") {
    return <>{children}</>;
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <p role="alert">{error}</p>
      </main>
    );
  }

  if (!ready) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <p>Checking administrator access…</p>
      </main>
    );
  }

  return (
    <div className="min-h-full" style={{ backgroundColor: brandTokens.light }}>
      <header
        className="border-b px-6 py-4"
        style={{ borderColor: brandTokens.dark, backgroundColor: brandTokens.white }}
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Unspent admin</p>
            <p className="text-sm">Didn&apos;t spend it? See it, Save it.</p>
          </div>
          <nav aria-label="Admin" className="flex flex-wrap gap-3">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="min-h-11 rounded px-3 py-2 text-sm font-medium"
                style={{
                  backgroundColor:
                    pathname === link.href ? brandTokens.secondary : "transparent",
                }}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              className="min-h-11 rounded px-3 py-2 text-sm font-medium"
              onClick={() => {
                void createWebDataAccess()
                  .auth.signOut()
                  .then(() => router.replace("/admin/sign-in"));
              }}
            >
              Sign out
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}
