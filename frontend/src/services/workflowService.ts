/**
 * DevCrucible — workflow service.
 *
 * Reads agent progress from the backend. Supports Server-Sent Events (SSE)
 * streaming when available, with a polling fallback.
 */

import { api } from "./api";
import type { AgentState, ProjectSession } from "@/types";

export type WorkflowUpdate = {
  sessionId: string;
  agentStates: AgentState[];
  session?: Partial<ProjectSession>;
};

type SSEHandler = (update: WorkflowUpdate) => void;

class WorkflowService {
  private es: EventSource | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private lastStates: AgentState[] = [];

  subscribe(
    sessionId: string,
    handlers: { onUpdate: SSEHandler; onError?: (e: Event) => void }
  ): () => void {
    // Prefer SSE when the backend advertises it.
    const supportsSSE = typeof EventSource !== "undefined";
    if (supportsSSE) {
      try {
        this.es = new EventSource(`/api/sessions/${encodeURIComponent(sessionId)}/stream`);
        this.es.onmessage = (ev) => {
          try {
            const data = JSON.parse(ev.data) as WorkflowUpdate;
            this.lastStates = data.agentStates;
            handlers.onUpdate(data);
          } catch {
            /* malformed event — ignore */
          }
        };
        this.es.onerror = (e) => {
          handlers.onError?.(e);
          this.fallbackPoll(sessionId, handlers);
        };
        return () => this.unsubscribe();
      } catch {
        /* EventSource constructor threw — fall back */
      }
    }
    this.fallbackPoll(sessionId, handlers);
    return () => this.unsubscribe();
  }

  private fallbackPoll(sessionId: string, handlers: { onUpdate: SSEHandler }) {
    this.timer = setInterval(async () => {
      try {
        const session = await api.get<ProjectSession>(
          `/sessions/${encodeURIComponent(sessionId)}`
        );
        const update: WorkflowUpdate = {
          sessionId,
          agentStates: session.agentStates,
          session,
        };
        if (JSON.stringify(this.lastStates) !== JSON.stringify(update.agentStates)) {
          this.lastStates = update.agentStates;
          handlers.onUpdate(update);
        }
      } catch {
        /* transient poll failure — keep retrying */
      }
    }, 2500);
  }

  private unsubscribe() {
    if (this.es) {
      this.es.close();
      this.es = null;
    }
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  async getAgentStates(sessionId: string): Promise<AgentState[]> {
    const session = await api.get<ProjectSession>(`/sessions/${encodeURIComponent(sessionId)}`);
    return session.agentStates;
  }
}

export const workflowService = new WorkflowService();