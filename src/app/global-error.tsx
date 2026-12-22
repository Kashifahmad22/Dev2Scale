"use client";

/**
 * Last-resort boundary: catches errors thrown by the root layout itself
 * (header, footer, analytics), which app/error.tsx cannot. It replaces the
 * whole document, so it is self-contained: no shared components, fonts or CSS.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-IN">
      <body style={{ margin: 0, background: "#03050c", color: "#f8fafc", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: "40rem", margin: "0 auto", padding: "20vh 1.5rem" }}>
          <h1 style={{ fontSize: "2rem", lineHeight: 1.1, margin: 0 }}>Sorry, this page hit an error.</h1>
          <p style={{ fontSize: "1.125rem", lineHeight: 1.6 }}>
            Try again, or email us at <a href="mailto:hello@dev2scale.com">hello@dev2scale.com</a>.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{ height: "3rem", padding: "0 1.5rem", border: 0, borderRadius: "999px", background: "#0757f2", color: "#fff", fontSize: "1rem", cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
