"use client";

import { ERROR_TEXT } from "@/lib/constants";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-background";

// What app/error.tsx and app/global-error.tsx both show: the 404 page's
// sibling, plus a way out.
export default function ErrorScreen({ retry }: { retry: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 p-4 text-center">
      <pre className="w-fit !leading-4 whitespace-pre-wrap">{ERROR_TEXT}</pre>
      <p className="text-sm">
        {`//`} something broke on my end. it&apos;s not you.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className={`cursor-pointer rounded-[7px] border-none bg-primary-background px-4 py-2 text-base text-theme-backdrop transition-all duration-300 hover:bg-primary-hover ${focusRing}`}
        >
          try-again
        </button>
        {/* A full page load on purpose: the app has just crashed. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/"
          className={`rounded-[7px] bg-primitive-slate-600 px-4 py-2 text-theme-heading-foreground transition-colors duration-300 hover:bg-primitive-slate-800 ${focusRing}`}
        >
          go-home
        </a>
      </div>
    </div>
  );
}
