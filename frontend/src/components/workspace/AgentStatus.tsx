/**
 * DevCrucible — agent status indicator.
 * Compact vertical rail: dot + label + detail.
 */

import { cn } from "@/lib/utils";
import { statusColor, statusLabel } from "@/lib/utils";
import type { AgentState } from "@/types";

export interface AgentStatusProps {
  state: AgentState;
  expanded?: boolean;
  onClick?: () => void;
}

export function AgentStatus({ state, onClick }: AgentStatusProps) {
  const color = statusColor(state.status);
  const label = statusLabel(state.status);

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-md p-2 text-left transition-colors",
        onClick && "hover:bg-muted"
      )}
    >
      <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
        {state.status === "working" ? (
          <span
            className={cn("absolute inset-0 rounded-full bg-current animate-ping opacity-60", color)}
            aria-hidden="true"
          />
        ) : null}
        <span className={cn("relative h-2.5 w-2.5 rounded-full bg-current", color)} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium text-foreground">
          Agent {state.agentId} · {state.agentName}
        </span>
        <span className="block text-xs text-muted-foreground">
          {state.status === "working" ? "Working…" : label}
        </span>
        {state.detail ? (
          <span className="block truncate text-[11px] text-muted-foreground">{state.detail}</span>
        ) : null}
      </span>
    </button>
  );
}

export default AgentStatus;