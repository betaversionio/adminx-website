"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  // Check for dark mode preference
  const isDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  return (
    <html lang="en" className={isDark ? "dark" : ""}>
      <body
        className={`${isDark ? "bg-neutral-950 text-white" : "bg-white text-neutral-900"}`}
      >
        <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          {/* Error Icon */}
          <div className="mb-8">
            <div
              className={`flex h-24 w-24 items-center justify-center rounded-full ${isDark ? "bg-red-500/10 ring-1 ring-red-500/20" : "bg-red-100 ring-1 ring-red-200"}`}
            >
              <svg
                className="h-12 w-12 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Critical Error
            </h1>
            <p
              className={`max-w-md text-lg ${isDark ? "text-neutral-400" : "text-neutral-600"}`}
            >
              A critical error occurred. Please try refreshing the page.
            </p>
            {error.digest && (
              <p
                className={`font-mono text-sm ${isDark ? "text-neutral-500" : "text-neutral-400"}`}
              >
                Error ID: {error.digest}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => reset()}
              className={`inline-flex h-12 items-center justify-center rounded-lg px-8 text-sm font-medium shadow-lg transition-all hover:-translate-y-0.5 ${isDark ? "bg-white text-neutral-900" : "bg-neutral-900 text-white"}`}
            >
              <svg
                className="mr-2 h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Try Again
            </button>
            <a
              href="/"
              className={`inline-flex h-12 items-center justify-center rounded-lg border px-8 text-sm font-medium transition-all hover:opacity-80 ${isDark ? "border-white/20 bg-white/10 text-white" : "border-neutral-300 bg-white text-neutral-900"}`}
            >
              Go Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
