/**
 * DevCrucible — persistent footer.
 * Required brand message on every page.
 */

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex h-12 w-full max-w-6xl items-center px-4 sm:px-6">
        <p className="text-xs text-muted-foreground">
          Built with love <span aria-label="blue heart" className="mx-1">💙</span> for the sake of students
        </p>
      </div>
    </footer>
  );
}