"use client";

import "./globals.css";
import { firaCode } from "./fonts";
import ErrorScreen from "@/components/ErrorScreen/ErrorScreen";

// Replaces the root layout when the layout itself fails, so it draws the
// site frame again. It leaves out Navbar and Footer: they may be what broke.
export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en" className={firaCode.className}>
      <body>
        <title>Something broke - Qudusayo</title>
        <div className="relative flex h-full flex-col overflow-hidden rounded border border-theme-stroke bg-theme-background">
          <header className="flex border-b border-theme-stroke text-textColor">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="p-4">
              Qudusayo
            </a>
          </header>
          <main className="flex-1 overflow-auto">
            <ErrorScreen retry={retry} />
          </main>
        </div>
      </body>
    </html>
  );
}
