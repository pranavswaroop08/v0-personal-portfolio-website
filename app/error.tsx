"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (error.digest) {
      console.error("Application error digest:", error.digest);
    }
  }, [error.digest]);

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full p-8 rounded-2xl glass text-center space-y-4">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="text-sm text-muted-foreground">
          An unexpected error occurred while rendering this page.
        </p>
        {error.digest && (
          <p className="text-xs font-mono text-muted-foreground">
            Reference: {error.digest}
          </p>
        )}
        <Button onClick={reset} size="sm">
          Try again
        </Button>
      </div>
    </main>
  );
}
