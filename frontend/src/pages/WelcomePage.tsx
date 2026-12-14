/**
 * DevCrucible — Welcome page (route: /).
 * Public landing + starting point. No login, no marketing fluff.
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { WelcomeHero } from "@/components/welcome/WelcomeHero";
import { IdeaDiscovery } from "@/components/welcome/IdeaDiscovery";
import { IdeaInput } from "@/components/welcome/IdeaInput";
import { projectService } from "@/services/projectService";
import { workflowService } from "@/services/workflowService";
import type { ProjectSession } from "@/types";

const DEV_MOCK =
  (import.meta.env.VITE_DEV_MOCK as string | undefined)?.toLowerCase() === "true";

export function WelcomePage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(text: string, files: File[]) {
    setError(null);
    setBusy(true);
    try {
      const res = await projectService.createSession({
        ideaText: text || "(no idea — please help me discover a project)",
        documents: files.map((f) => ({
          name: f.name,
          mimeType: f.type || "application/octet-stream",
          size: f.size,
        })),
      });

      // Upload documents one-by-one (best-effort; failures don't block session).
      for (const f of files) {
        try {
          await projectService.uploadDocument(res.sessionId, f);
        } catch {
          /* non-fatal: session still created without extracted doc */
        }
      }

      // Start listening for Agent 0 progress.
      workflowService.subscribe(res.sessionId, {
        onUpdate: () => { /* workspace will poll on mount */ },
        onError: () => {},
      });

      navigate(`/workspace/${res.sessionId}`);
    } catch (e) {
      const msg =
        e instanceof Error
          ? e.message
          : "Could not create a project session. Please try again.";
      setError(msg);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col">
      <WelcomeHero />
      <IdeaDiscovery />
      <div className="pb-16">
        <IdeaInput onSubmit={handleSubmit} busy={busy} />
      </div>

      {DEV_MOCK ? (
        <div className="mx-auto w-full max-w-3xl px-4 pb-8 sm:px-6">
          <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
            Development mock mode is enabled — responses are simulated and do not reflect real agent execution.
          </p>
        </div>
      ) : null}

      {error ? (
        <div className="mx-auto w-full max-w-3xl px-4 pb-8 sm:px-6" role="alert">
          <div className="flex items-center justify-between gap-3 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
            <span>{error}</span>
            <button
              onClick={() => setError(null)}
              className="underline-offset-2 hover:underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default WelcomePage;