/**
 * DevCrucible — project session service.
 * Wraps backend endpoints for anonymous project sessions.
 */

import { api, HttpError } from "./api";
import type {
  ProjectSession,
  CreateSessionRequest,
  SelectIdeaRequest,
  UploadedDocument,
} from "@/types";

export interface CreateSessionResponse {
  sessionId: string;
  session: ProjectSession;
}

export interface UploadDocumentResponse {
  document: UploadedDocument;
}

class ProjectService {
  async createSession(payload: CreateSessionRequest): Promise<CreateSessionResponse> {
    return api.post<CreateSessionResponse>("/sessions", payload);
  }

  async getSession(sessionId: string): Promise<ProjectSession> {
    return api.get<ProjectSession>(`/sessions/${encodeURIComponent(sessionId)}`);
  }

  async uploadDocument(
    sessionId: string,
    file: File,
    onProgress?: (pct: number) => void
  ): Promise<UploadDocumentResponse> {
    const form = new FormData();
    form.append("file", file);

    const url = `${api.getBase?.() ?? "/api"}/sessions/${encodeURIComponent(sessionId)}/documents`;
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", url);
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100));
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(JSON.parse(xhr.responseText || "{}") as UploadDocumentResponse);
        } else {
          reject(new HttpError(xhr.status, `Upload failed (${xhr.status})`));
        }
      };
      xhr.onerror = () => reject(new HttpError(0, "Network error during upload"));
      xhr.send(form);
    });
  }

  async selectIdea(sessionId: string, payload: SelectIdeaRequest): Promise<ProjectSession> {
    return api.post<ProjectSession>(`/sessions/${encodeURIComponent(sessionId)}/select-idea`, payload);
  }

  async askAgent4(
    sessionId: string,
    payload: { question: string; currentWeekTask?: string }
  ): Promise<{ answer: string }> {
    return api.post<{ answer: string }>(
      `/sessions/${encodeURIComponent(sessionId)}/ask-developer`,
      payload
    );
  }

  async requestGatekeeperChallenge(sessionId: string): Promise<{
    challengeId: string;
    type: "predict-output" | "spot-trap";
    snippet: string;
    question: string;
    hint: string | null;
  }> {
    return api.post(
      `/sessions/${encodeURIComponent(sessionId)}/gatekeeper/challenge`
    );
  }

  async verifyGatekeeper(
    sessionId: string,
    payload: { challengeId: string; answer: string }
  ): Promise<{
    correct: boolean;
    explanation: string;
    automationUnlocked: boolean;
  }> {
    return api.post(
      `/sessions/${encodeURIComponent(sessionId)}/gatekeeper/verify`,
      payload
    );
  }

  async exportProjectZip(sessionId: string): Promise<Blob> {
    const res = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}/export`);
    if (!res.ok) {
      const { HttpError } = await import("./api");
      throw new HttpError(res.status, `Export failed (${res.status})`);
    }
    return res.blob();
  }
}

export const projectService = new ProjectService();