import Link from "next/link";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { SignOutButton } from "@/components/sign-out-button";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <section className="glass-panel w-full max-w-4xl rounded-[2rem] p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.75rem] bg-[#f7ecdf] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              Signed In
            </p>
            <h1 className="hero-title mt-4 text-4xl font-semibold text-[var(--foreground)]">
              Welcome, {session.user.name ?? "Google User"}.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
              Your Google authentication is active, and this page is protected on
              the server. Unauthenticated visitors are redirected back to the
              login/register screen.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-white/80"
              >
                Back to Auth Page
              </Link>
              <SignOutButton />
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-white/80 p-6">
            <p className="text-sm font-semibold text-[var(--accent-strong)]">
              Session details
            </p>

            <div className="mt-5 space-y-4 text-sm text-[var(--muted)]">
              <div className="rounded-2xl border border-[var(--border)] p-4">
                <p className="font-medium text-[var(--foreground)]">Name</p>
                <p className="mt-1 break-words">
                  {session.user.name ?? "No name returned"}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] p-4">
                <p className="font-medium text-[var(--foreground)]">Email</p>
                <p className="mt-1 break-words">
                  {session.user.email ?? "No email returned"}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] p-4">
                <p className="font-medium text-[var(--foreground)]">User ID</p>
                <p className="mt-1 break-all">{session.user.id}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
