import React from 'react';
import { Upload, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging tailwind classes safely
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DropzoneProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
  className?: string;
}

export function Dropzone({ onFileSelect, isProcessing, className }: DropzoneProps) {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative flex flex-col items-center justify-center w-full h-96 border-2 border-dashed rounded-2xl transition-all duration-300",
        isDragging ? "border-research-accent bg-research-accent/5" : "border-white/5 bg-research-surface",
        isProcessing && "opacity-50 pointer-events-none",
        className
      )}
    >
      <input
        type="file"
        accept="application/pdf"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleFileInput}
        disabled={isProcessing}
      />
      
      {isProcessing ? (
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <Loader2 className="w-16 h-16 text-research-accent animate-spin" />
            <div className="absolute inset-0 blur-xl bg-research-accent/20 animate-pulse" />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-research-accent">Synthesizing Methodology</p>
            <p className="text-[10px] font-mono opacity-40 uppercase">Mapping logical implementation paths...</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-8 p-12 text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 accent-glow">
            <Upload className="w-8 h-8 text-research-accent" />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight text-white">Ingest Research Paper</h3>
            <p className="text-sm text-balance text-slate-400">
              Drop your arXiv PDF to begin logical mapping. The architect will extract methodologies and generate executable Python logic.
            </p>
            <div className="flex items-center justify-center gap-2 pt-4">
              <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Awaiting PDF</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
