"use client";

import ErrorScreen from "@/components/ErrorScreen/ErrorScreen";

// A page that crashes shows this inside the layout, so the navbar and footer
// stay. global-error.tsx only takes over when the layout itself fails.
export default function Error({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return <ErrorScreen retry={retry} />;
}
