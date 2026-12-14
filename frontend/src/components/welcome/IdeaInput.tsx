/**
 * DevCrucible — unified idea input + document upload.
 * Single prominent area. Supports text, PDF, DOCX/DOC.
 * Empty input is allowed (request for idea discovery).
 */

import { useState, useRef, type ChangeEvent, type DragEvent } from "react";
import { Button } from "@/components/ui/button";
import { Paperclip, Upload, X, FileText, File } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatBytes } from "@/lib/utils";

const ACCEPTED = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "text/plain",
];
const MAX_SIZE = 25 * 1024 * 1024; // 25 MB

export interface UploadedFile {
  file: File;
  preview?: string;
  error?: string;
}

interface IdeaInputProps {
  onSubmit: (text: string, files: File[]) => void;
  busy?: boolean;
  disabled?: boolean;
}

export function IdeaInput({ onSubmit, busy = false, disabled = false }: IdeaInputProps) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (f: File): string | undefined => {
    if (f.size > MAX_SIZE) return `File too large (max ${formatBytes(MAX_SIZE)})`;
    const lower = f.name.toLowerCase();
    const okByType = ACCEPTED.includes(f.type) || lower.endsWith(".pdf") || lower.endsWith(".docx") || lower.endsWith(".doc") || lower.endsWith(".txt");
    if (!okByType) return "Unsupported file type (use PDF, DOCX, DOC, or TXT)";
    return undefined;
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming: UploadedFile[] = [];
    for (const f of Array.from(list)) {
      const err = validateFile(f);
      incoming.push({ file: f, error: err });
    }
    setFiles((prev) => [...prev, ...incoming]);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const clearAll = () => {
    setText("");
    setFiles([]);
  };

  const canSubmit = !disabled && !busy;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={cn(
          "rounded-xl border border-border bg-card p-4 transition-colors sm:p-5",
          isDragging && "border-primary bg-primary-soft/40",
          disabled && "opacity-60"
        )}
      >
        <textarea
          value={text}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value)}
          disabled={disabled}
          rows={4}
          placeholder="Start with a thought, a problem, or something you wish existed…"
          className="w-full resize-y bg-transparent text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
          aria-label="Describe your idea or problem"
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx,.doc,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,text/plain"
            multiple
            className="hidden"
            onChange={(e: ChangeEvent<HTMLInputElement>) => addFiles(e.target.files)}
            disabled={disabled}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip className="h-4 w-4" aria-hidden="true" />
            Attach document
          </Button>

          <div className="ml-auto flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={files.length === 0 || disabled}
              onClick={clearAll}
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Clear
            </Button>
            <Button
              type="button"
              variant="default"
              size="sm"
              disabled={!canSubmit}
              onClick={() => onSubmit(text, files.map((f) => f.file))}
            >
              Let's Get Started
            </Button>
          </div>
        </div>

        {files.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-border pt-3">
            {files.map((f, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm">
                {f.error ? (
                  <File className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                ) : (
                  <FileText className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                )}
                <span className="truncate">
                  {f.file.name} <span className="text-muted-foreground">({formatBytes(f.file.size)})</span>
                </span>
                {f.error ? (
                  <span className="text-xs text-red-500">{f.error}</span>
                ) : (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400">valid</span>
                )}
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  disabled={disabled}
                  className="ml-auto rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label={`Remove ${f.file.name}`}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Supported: PDF, DOCX, DOC, TXT up to {formatBytes(MAX_SIZE)}. We extract text for processing; documents are not stored permanently.
      </p>
    </div>
  );
}

export default IdeaInput;