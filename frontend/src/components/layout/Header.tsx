/**
 * DevCrucible — compact header.
 * Minimal wordmark + optional session title + new-project link.
 */

import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

interface HeaderProps {
  sessionTitle?: string;
}

export function Header({ sessionTitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-medium tracking-tight">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
          DevCrucible
        </Link>
        <div className="flex items-center gap-3">
          {sessionTitle ? (
            <span className="hidden max-w-[220px] truncate text-sm text-muted-foreground sm:inline">
              {sessionTitle}
            </span>
          ) : null}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            New project
          </Link>
        </div>
      </div>
    </header>
  );
}