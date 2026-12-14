/**
 * DevCrucible — agent workflow rail.
 * Vertical progress rail driven by real backend state.
 */

import { cn } from "@/lib/utils";
import { AgentStatus } from "./AgentStatus";
import type { AgentState } from "@/types";

export interface AgentWorkflowProps {
  states: AgentState[];
  onAgentClick?: (agentId: number) => void;
  className?: string;
}

export function AgentWorkflow({ states, onAgentClick, className }: AgentWorkflowProps) {
  const sorted = [...states].sort((a, b) => a.agentId - b.agentId);

  return (
    <nav aria-label="Agent workflow" className={cn("space-y-1", className)}>
      {sorted.map((s) => (
        <AgentStatus
          key={s.agentId}
          state={s}
          onClick={onAgentClick ? () => onAgentClick(s.agentId) : undefined}
        />
      ))}
    </nav>
  );
}

export default AgentWorkflow;