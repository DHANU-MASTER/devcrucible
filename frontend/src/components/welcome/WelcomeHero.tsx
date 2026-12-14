/**
 * DevCrucible — welcome hero.
 * Editorial landing content. Exact required copy, strict hierarchy.
 */

export function WelcomeHero() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        YOUR IDEA. YOUR JOURNEY.
      </p>
      <h1 className="mt-3 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
        Welcome to DevCrucible
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Every great product starts somewhere.
      </p>
    </section>
  );
}