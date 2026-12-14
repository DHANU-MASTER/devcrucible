/**
 * DevCrucible — standalone document upload control.
 * Reusable dropzone for PDF/DOCX/DOC/TXT.
 */

import { useState, useRef, type DragEvent } from "react";
import { Paperclip, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatBytes } from "@/lib/utils";

const ACCEPTED_TYPES = [".pdf", ".docx", ".doc", ".txt"];
const MAX_SIZE = 25 * 1024 * 1024;

export interface DocumentUploadProps {
  onFiles: (files: File[]) => void;
  disabled?: boolean;
}

export function DocumentUpload({ onFiles, disabled = false }: DocumentUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const list = Array.from(e.dataTransfer.files).filter((f) => isValid(f));
    if (list.length) onFiles(list);
  };

  function isValid(f: File): boolean {
    const lower = f.name.toLowerCase();
    return (
      f.size <= MAX_SIZE &&
      ACCEPTED_TYPES.some((ext) => lower.endsWith(ext))
    );
  }

  return (
    <label
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-card px-4 py-6 text-center transition-colors hover:bg-muted",
        isDragging && "border-primary bg-primary-soft/40",
        disabled && "cursor-not-allowed opacity-60"
      )}
    >
      <UploadCloud className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
      <span className="text-sm text-muted-foreground">
        Drop PDF, DOCX, or TXT here, or <span className="text-primary underline-offset-4 hover:underline">browse</span>
      </span>
      <span className="text-xs text-muted-foreground">Max {formatBytes(MAX_SIZE)}</span>
      <input
        ref={ref}
        type="file"
        accept=".pdf,.docx,.doc,.txt"
        multiple
        className="hidden"
        disabled={disabled}
        onChange={(e) => {
          const list = Array.from(e.target.files ?? []).filter(isValid);
          if (list.length) onFiles(list);
          e.target.value = "";
        }}
      />
    </label>
  );
}

export default DocumentUpload;