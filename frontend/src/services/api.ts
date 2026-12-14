/**
 * DevCrucible — API client.
 *
 * Thin fetch wrapper with typed errors. All calls target the Java 25 + Spring Boot
 * backend via the Vite dev proxy (or a configured base URL in production).
 */

import type { ApiError } from "@/types";

const BASE = (import.meta.env.VITE_API_BASE_URL as string) ?? "/api";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

async function parseError(res: Response): Promise<HttpError> {
  let message = `Request failed with status ${res.status}`;
  try {
    const body = (await res.json()) as Partial<ApiError>;
    if (body?.message) message = body.message;
    else if (body?.error) message = body.error;
  } catch {
    /* ignore parse failure */
  }
  return new HttpError(res.status, message);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    throw await parseError(res);
  }
  if (res.status === 204) return undefined as unknown as T;
  return (await res.json()) as T;
}

export const api = {
  get: <T>(path: string, init?: RequestInit) => request<T>(path, init),
  post: <T>(path: string, body?: unknown, init?: RequestInit) =>
    request<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined, ...init }),
  put: <T>(path: string, body?: unknown, init?: RequestInit) =>
    request<T>(path, { method: "PUT", body: body ? JSON.stringify(body) : undefined, ...init }),
  del: <T>(path: string, init?: RequestInit) => request<T>(path, { method: "DELETE", ...init }),
};

export default api;