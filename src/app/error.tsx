"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" data-gl="scatter" className="theme-dark relative flex min-h-[70svh] items-center bg-void pb-20 pt-[calc(var(--header-height)+3rem)]">
      <Container>
        <p className="label text-ink-muted">Something went wrong</p>
        <h1 className="mt-5 max-w-2xl text-display-md text-ink">Sorry — this page hit an error.</h1>
        <p className="mt-5 max-w-xl text-lg text-ink-soft">Try again, or head back home. If it keeps happening, please let us know.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button onClick={reset} size="lg">
            Try again
          </Button>
          <Button href="/" size="lg" variant="secondary">
            Back to home
          </Button>
        </div>
      </Container>
    </main>
  );
}
