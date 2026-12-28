"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-rds-carbon px-6 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rds-gold">
        System Notice
      </p>
      <h1 className="display-section mt-4 text-white">Something Went Wrong</h1>
      <p className="mt-4 max-w-md text-sm text-rds-silver">
        An unexpected error occurred while rendering this page. Please retry or return to the
        homepage.
      </p>
      <div className="mt-8">
        <Button variant="gold" onClick={() => reset()}>
          Try Again
        </Button>
      </div>
    </section>
  );
}
