import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let b = bytes;
  let i = 0;
  while (b >= 1024 && i < units.length - 1) { b /= 1024; i++; }
  return `${b.toFixed(b < 10 && i > 0 ? 1 : 0)} ${units[i]}`;
}

export function truncate(str: string, n = 80): string {
  if (str.length <= n) return str;
  return `${str.slice(0, n - 1).trimEnd()}…`;
}

export function statusLabel(s: string): string {
  const map: Record<string, string> = {
    waiting: "Waiting",
    working: "Working…",
    completed: "Done",
    "needs-input": "Needs input",
    failed: "Failed",
  };
  return map[s] ?? s;
}

export function statusColor(s: string): string {
  const map: Record<string, string> = {
    waiting: "text-muted-foreground",
    working: "text-primary",
    completed: "text-emerald-600 dark:text-emerald-400",
    "needs-input": "text-amber-600 dark:text-amber-400",
    failed: "text-red-600 dark:text-red-400",
  };
  return map[s] ?? "text-muted-foreground";
}