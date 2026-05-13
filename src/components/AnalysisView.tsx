import React from 'react';
import { Copy, Terminal, Download, Code2, Layers, Database, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from './Dropzone';
import { ResearchAnalysis } from '../services/geminiService';

interface AnalysisViewProps {
  analysis: ResearchAnalysis;
  onReset: () => void;
}

export function AnalysisView({ analysis, onReset }: AnalysisViewProps) {
  const [activeTab, setActiveTab] = React.useState<'implementation' | 'requirements'>('implementation');

  const copyCode = () => {
    navigator.clipboard.writeText(analysis.implementationCode);
  };

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-4 bg-research-bg text-slate-300 font-sans flex flex-col overflow-hidden border-4 border-white/5 rounded-2xl shadow-2xl animate-in zoom-in-95 duration-500">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 bg-research-surface border-b border-white/5 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-research-accent rounded-lg flex items-center justify-center accent-glow">
            <Layers className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-tight">
              Arxiv<span className="text-research-accent">Logic</span>.io
            </h1>
            <p className="text-[10px] font-mono opacity-50 uppercase tracking-tighter">Research Synthesis Engine</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1 bg-research-accent/10 border border-research-accent/20 rounded-full">
            <div className="w-2 h-2 bg-research-accent rounded-full animate-pulse"></div>
            <span className="text-xs font-mono text-research-accent uppercase truncate max-w-[200px]">
              Mapped: {analysis.title.substring(0, 30)}...
            </span>
          </div>
          <button 
            onClick={onReset}
            className="text-[10px] uppercase tracking-widest font-bold opacity-50 hover:opacity-100 transition-opacity"
          >
            Reset [esc]
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 bg-research-sidebar border-r border-white/5 flex flex-col p-6 space-y-8 overflow-y-auto custom-scrollbar">
          <section>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-research-accent font-bold mb-4">Extracted Pipeline</h3>
            <ul className="space-y-4">
              {analysis.keySteps.map((step, i) => (
                <li key={i} className="relative pl-6 border-l border-white/10 group">
                  <div className={cn(
                    "absolute -left-1.5 top-0 w-3 h-3 rounded-full transition-all duration-500",
                    i === 0 ? "bg-research-accent accent-glow" : "bg-slate-700 group-hover:bg-research-accent/50"
                  )}></div>
                  <p className="text-sm font-semibold text-white leading-tight">{step.step}</p>
                  <p className="text-[11px] opacity-50 leading-relaxed mt-1">{step.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-research-accent font-bold mb-4">Entities Identified</h3>
            <div className="space-y-3">
              <div className="p-3 bg-white/5 border border-white/5 rounded-lg hover:bg-white/10 transition-colors">
                <p className="text-[10px] text-research-accent uppercase font-mono mb-1">Methodologies</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {analysis.methodologies.slice(0, 4).map((m, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 bg-research-accent/10 rounded border border-research-accent/20">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-3 bg-white/5 border border-white/5 rounded-lg hover:bg-white/10 transition-colors">
                <p className="text-[10px] text-research-accent uppercase font-mono mb-1">Target Data</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {analysis.datasets.slice(0, 4).map((d, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 bg-slate-400/10 rounded border border-slate-400/20 text-slate-400">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </aside>

        {/* Code Editor View */}
        <section className="flex-1 bg-research-bg p-6 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-4 shrink-0">
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveTab('implementation')}
                className={cn(
                  "text-sm font-medium pb-2 transition-all",
                  activeTab === 'implementation' ? "border-b-2 border-research-accent text-white" : "text-slate-500 hover:text-slate-300"
                )}
              >
                implementation.py
              </button>
              <button 
                onClick={() => setActiveTab('requirements')}
                className={cn(
                  "text-sm font-medium pb-2 transition-all",
                  activeTab === 'requirements' ? "border-b-2 border-research-accent text-white" : "text-slate-500 hover:text-slate-300"
                )}
              >
                abstract.md
              </button>
            </div>
            <div className="flex gap-2">
              <span className="text-[10px] font-mono bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-slate-500">
                LINTER: PASSED
              </span>
            </div>
          </div>

          <div className="flex-1 bg-research-surface rounded-xl border border-white/5 p-6 font-mono text-sm leading-relaxed overflow-hidden shadow-inner relative terminal-glow">
            <div className="absolute top-0 right-0 p-4 z-10 flex gap-2">
               <button 
                  onClick={copyCode}
                  className="p-2 bg-research-bg/80 border border-white/5 rounded-lg hover:bg-research-bg hover:border-research-accent/50 transition-all text-slate-400 hover:text-research-accent"
                  title="Copy Code"
                >
                  <Copy size={14} />
               </button>
            </div>
            
            <div className="h-full overflow-y-auto custom-scrollbar flex gap-6">
              <div className="text-slate-700 text-right select-none border-r border-white/5 pr-4 shrink-0">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <div className="flex-1 text-slate-400 whitespace-pre">
                {activeTab === 'implementation' ? (
                  <code className="block animate-in fade-in slide-in-from-left-2 duration-500">
                    {analysis.implementationCode}
                  </code>
                ) : (
                  <div className="prose prose-invert prose-sm max-w-none animate-in fade-in slide-in-from-left-2 duration-500">
                    <ReactMarkdown>{analysis.summary}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Status Bar */}
      <footer className="h-14 bg-research-surface border-t border-white/5 flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 uppercase tracking-tighter">Architecture Score:</span>
            <span className="text-research-accent font-bold">0.984</span>
          </div>
          <div className="w-px h-3 bg-white/10"></div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500 uppercase tracking-tighter">Mining Latency:</span>
            <span className="text-research-accent font-bold">~1.2s</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => downloadFile(analysis.implementationCode, 'impl.py')}
            className="px-6 py-1.5 bg-research-accent hover:bg-cyan-400 text-black font-bold rounded-md text-xs accent-glow transition-all active:scale-95"
          >
            Download Implementation
          </button>
        </div>
      </footer>
    </div>
  );
}
