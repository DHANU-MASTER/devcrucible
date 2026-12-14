/**
 * DevCrucible — two introductory sections.
 * "Have an idea? Let's refine it." and "No idea? No problem."
 * Deliberately distinct layouts: one left-aligned emphasis, one bordered panel.
 */

export function IdeaDiscovery() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 sm:px-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight">
            Have an idea? Let's refine it.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Turn that rough thought into something real. Bring your concept, your problem, or even a half-formed idea.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="font-display text-2xl font-medium tracking-tight">
            No idea? No problem.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Our DevCrucible will do it — helping you discover possibilities and find a project worth building.
          </p>
        </div>
      </div>
    </section>
  );
}