"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

const tabs = [
  {
    id: "login",
    eyebrow: "Welcome back",
    title: "Sign in and pick up where you left off.",
    description:
      "Use your Google account to securely access your workspace in one click.",
    buttonLabel: "Continue with Google",
    helper: "Already have access? Google signs you in instantly.",
  },
  {
    id: "register",
    eyebrow: "Create account",
    title: "Register in seconds with your Google profile.",
    description:
      "Your first Google sign-in creates the account automatically, so there is no extra signup form to manage.",
    buttonLabel: "Register with Google",
    helper: "New here? Your Google account becomes your signup method.",
  },
] as const;

export function AuthCard() {
  const [mode, setMode] = useState<(typeof tabs)[number]["id"]>("login");

  const activeTab = tabs.find((tab) => tab.id === mode) ?? tabs[0];

  return (
    <section className="glass-panel fade-up rounded-[2rem] p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="soft-grid relative overflow-hidden rounded-[1.75rem] bg-[#f6ecdf] p-8 text-[#2f1d13]">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-[#bf5a2b]/15 blur-3xl" />
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.32em] text-[#8f3915]">
            Secure Google Authentication
          </p>
          <h1 className="hero-title max-w-lg text-4xl leading-tight font-semibold sm:text-5xl">
            One elegant page for login and registration.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#6f5b4e] sm:text-lg">
            Built with Next.js App Router and Auth.js so your users can sign in
            with Google without friction.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.25rem] border border-[#8f3915]/10 bg-white/70 p-4">
              <p className="text-sm font-semibold text-[#8f3915]">
                Register Flow
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6f5b4e]">
                First-time Google sign-in creates the user account automatically.
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-[#8f3915]/10 bg-white/70 p-4">
              <p className="text-sm font-semibold text-[#8f3915]">Login Flow</p>
              <p className="mt-2 text-sm leading-6 text-[#6f5b4e]">
                Returning users are redirected straight into the dashboard.
              </p>
            </div>
          </div>
        </div>

        <div className="fade-up-delay flex flex-col justify-between rounded-[1.75rem] bg-[var(--surface-strong)] p-6 sm:p-8">
          <div>
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[#f3e7d9] p-1">
              {tabs.map((tab) => {
                const isActive = tab.id === mode;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "bg-white text-[var(--accent-strong)] shadow-sm"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {tab.id === "login" ? "Login" : "Register"}
                  </button>
                );
              })}
            </div>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              {activeTab.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              {activeTab.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              {activeTab.description}
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/dashboard",
                })
              }
              className="flex w-full items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-5 py-4 text-base font-semibold text-white transition hover:bg-[var(--accent-strong)]"
            >
              <GoogleIcon />
              {activeTab.buttonLabel}
            </button>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
              {activeTab.helper}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 rounded-full bg-white p-0.5"
    >
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.7 3.6 14.6 2.7 12 2.7 6.9 2.7 2.8 6.8 2.8 12s4.1 9.3 9.2 9.3c5.3 0 8.8-3.7 8.8-8.9 0-.6-.1-1.1-.1-1.5H12Z"
      />
      <path
        fill="#34A853"
        d="M2.8 12c0 2 0.7 3.8 1.9 5.2l3.2-2.5c-.8-.7-1.3-1.7-1.3-2.8s.5-2.1 1.3-2.8L4.7 6.8A9.2 9.2 0 0 0 2.8 12Z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.3c2.5 0 4.6-.8 6.1-2.3l-3-2.4c-.8.5-1.8.9-3.1.9-2.5 0-4.6-1.7-5.4-3.9l-3.2 2.5c1.6 3.1 4.8 5.2 8.6 5.2Z"
      />
      <path
        fill="#4285F4"
        d="M18.1 19c1.8-1.7 2.7-4.1 2.7-6.6 0-.6-.1-1.1-.1-1.5H12v3.9h5.4c-.3 1.5-1.2 2.8-2.3 3.7l3 2.5Z"
      />
    </svg>
  );
}
