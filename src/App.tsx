/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Cpu, FlaskConical, AlertCircle } from 'lucide-react';
import { Dropzone } from './components/Dropzone';
import { AnalysisView } from './components/AnalysisView';
import { analyzeResearchPaper, ResearchAnalysis } from './services/geminiService';

export default function App() {
  const [file, setFile] = React.useState<File | null>(null);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [analysis, setAnalysis] = React.useState<ResearchAnalysis | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleFileSelect = async (selectedFile: File) => {
    setFile(selectedFile);
    setIsProcessing(true);
    setError(null);

    try {
      // Convert file to base64
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve(base64);
        };
        reader.onerror = reject;
      });
      reader.readAsDataURL(selectedFile);
      
      const base64 = await base64Promise;
      const result = await analyzeResearchPaper(base64);
      setAnalysis(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setAnalysis(null);
    setError(null);
  };

  const loadSample = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setAnalysis(SAMPLE_ANALYSIS);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 grid-overlay bg-research-bg text-slate-300 font-sans flex flex-col overflow-hidden selection:bg-research-accent selection:text-black">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-research-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>

      <header className="h-16 flex items-center justify-between px-8 bg-research-surface border-b border-white/5 shadow-2xl relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-research-accent rounded-lg flex items-center justify-center accent-glow">
            <Cpu className="text-black w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-tight">
              Arxiv<span className="text-research-accent">Logic</span>.io
            </h1>
            <p className="text-[10px] font-mono opacity-50 uppercase tracking-tighter">Research Synthesis Engine</p>
          </div>
        </div>
        {!analysis && (
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <span className="text-xs font-mono text-slate-500">ENGINE STATUS:</span>
              <span className="text-xs font-mono text-emerald-400">READY</span>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 relative z-10 flex flex-col items-center justify-center p-6 overflow-y-auto custom-scrollbar">
        {!analysis && (
          <div className="w-full max-w-4xl space-y-12 py-12">
            <div className="space-y-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                  Automate the<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-research-accent to-cyan-200">Research Pipeline</span>
                </h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-serif italic"
              >
                Zero-shot synthesis of academic papers into functional, logically structured Python implementation layers.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto w-full relative group"
            >
              <div className="absolute -inset-1 bg-research-accent/20 blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
              <Dropzone 
                onFileSelect={handleFileSelect} 
                isProcessing={isProcessing} 
                className="relative z-10 shadow-2xl"
              />
              {!isProcessing && (
                <div className="mt-6 flex flex-col items-center gap-4 animate-in fade-in slide-in-from-top-2 duration-1000 delay-500">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">No paper on hand?</p>
                  <button 
                    onClick={loadSample}
                    className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono text-research-accent uppercase tracking-[0.2em] hover:bg-research-accent/10 hover:border-research-accent/40 transition-all active:scale-95"
                  >
                    Try Sample Analysis [Transformer Architecture]
                  </button>
                </div>
              )}
            </motion.div>

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 p-4 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20 text-sm font-mono max-w-xl mx-auto"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}

            <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-t border-white/5 opacity-50">
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-research-accent">Pipeline Mining</h4>
                <p className="text-xs leading-relaxed text-slate-400">Deep extraction of algorithmic sequences and procedural methodologies from raw LaTeX/PDF structures.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-research-accent">Logic Synthesis</h4>
                <p className="text-xs leading-relaxed text-slate-400">Translating abstract mathematical definitions into modular, executable Python classes and functions.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-research-accent">Entity Mapping</h4>
                <p className="text-xs leading-relaxed text-slate-400">Automatic identification of benchmark datasets, hyperparameter configurations, and architectural backbones.</p>
              </div>
            </div>
          </div>
        )}

        {analysis && (
          <AnalysisView 
            analysis={analysis} 
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="h-14 bg-research-surface border-t border-white/5 flex items-center justify-between px-8 relative z-20 shrink-0">
        <div className="flex items-center gap-6 text-[10px] font-mono opacity-40">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">CORES ONLINE:</span>
            <span className="text-research-accent">32/32</span>
          </div>
          <div className="w-px h-3 bg-white/10"></div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500">SSL ENCRYPTION:</span>
            <span className="text-research-accent">ACTIVE</span>
          </div>
        </div>
        <div className="text-[10px] font-mono tracking-[0.3em] opacity-30">
          © 2024 ARXIV LOGIC SYNTHESIZER
        </div>
      </footer>
    </div>
  );
}

const SAMPLE_ANALYSIS: ResearchAnalysis = {
  title: "Attention Is All You Need",
  summary: "This paper proposes a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train.",
  methodologies: ["Self-Attention", "Multi-Head Attention", "Positional Encoding", "Label Smoothing", "Residual Connections"],
  datasets: ["WMT 2014 English-German", "WMT 2014 English-French"],
  keySteps: [
    {
      step: "Input Embedding & Positional Encoding",
      description: "Tokens are mapped to d-dimensional vectors. Since the model lacks recurrence, sine and cosine functions of different frequencies are added to provide positional information."
    },
    {
      step: "Multi-Head Attention Mechanism",
      description: "Linearly projects queries, keys, and values h times. Scaled dot-product attention is performed in parallel, allowing the model to attend to information from different representation subspaces."
    },
    {
      step: "Position-wise Feed-Forward Networks",
      description: "Each layer in the encoder and decoder contains a fully connected feed-forward network, applied to each position separately and identically."
    },
    {
      step: "Residual Connections & Layer Norm",
      description: "A residual connection is employed around each of the sub-layers, followed by layer normalization: LayerNorm(x + Sublayer(x))."
    },
    {
      step: "Linear and Softmax Output",
      description: "The decoder output is transformed back to a distribution over vocabulary via a linear layer and a softmax function to predict the next token."
    }
  ],
  implementationCode: `import torch
import torch.nn as nn
import math

# Step 1: Input Embedding & Positional Encoding
class PositionalEncoding(nn.Module):
    def __init__(self, d_model, max_len=5000):
        super().__init__()
        pe = torch.zeros(max_len, d_model)
        position = torch.arange(0, max_len, dtype=torch.float).unsqueeze(1)
        div_term = torch.exp(torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model))
        pe[:, 0::2] = torch.sin(position * div_term)
        pe[:, 1::2] = torch.cos(position * div_term)
        self.register_buffer('pe', pe.unsqueeze(0))

    def forward(self, x):
        return x + self.pe[:, :x.size(1)]

class Embeddings(nn.Module):
    def __init__(self, d_model, vocab_size):
        super().__init__()
        self.lut = nn.Embedding(vocab_size, d_model)
        self.d_model = d_model

    def forward(self, x):
        return self.lut(x) * math.sqrt(self.d_model)

# Step 2: Multi-Head Attention Mechanism
class MultiHeadAttention(nn.Module):
    def __init__(self, d_model, num_heads):
        super().__init__()
        self.num_heads = num_heads
        self.d_model = d_model
        assert d_model % num_heads == 0
        
        self.d_k = d_model // num_heads
        self.query = nn.Linear(d_model, d_model)
        self.key = nn.Linear(d_model, d_model)
        self.value = nn.Linear(d_model, d_model)
        self.fc_out = nn.Linear(d_model, d_model)

    def forward(self, q, k, v, mask=None):
        N = q.shape[0]
        queries = self.query(q).reshape(N, -1, self.num_heads, self.d_k).transpose(1, 2)
        keys = self.key(k).reshape(N, -1, self.num_heads, self.d_k).transpose(1, 2)
        values = self.value(v).reshape(N, -1, self.num_heads, self.d_k).transpose(1, 2)
        
        energy = torch.matmul(queries, keys.transpose(-2, -1)) / math.sqrt(self.d_k)
        if mask is not None:
            energy = energy.masked_fill(mask == 0, float("-1e20"))
            
        attention = torch.softmax(energy, dim=-1)
        out = torch.matmul(attention, values).transpose(1, 2).reshape(N, -1, self.d_model)
        return self.fc_out(out)

# Step 3 & 4: Position-wise Feed-Forward Networks & Residual Connections
class TransformerBlock(nn.Module):
    def __init__(self, d_model, heads, dropout, forward_expansion):
        super().__init__()
        self.attention = MultiHeadAttention(d_model, heads)
        self.norm1 = nn.LayerNorm(d_model)
        self.norm2 = nn.LayerNorm(d_model)
        
        self.feed_forward = nn.Sequential(
            nn.Linear(d_model, forward_expansion * d_model),
            nn.ReLU(),
            nn.Linear(forward_expansion * d_model, d_model)
        )
        self.dropout = nn.Dropout(dropout)

    def forward(self, v, k, q, mask):
        attention = self.attention(v, k, q, mask)
        x = self.dropout(self.norm1(attention + q))
        forward = self.feed_forward(x)
        out = self.dropout(self.norm2(forward + x))
        return out

# Step 5: Full Network Architecture and Linear Output
class Transformer(nn.Module):
    def __init__(self, src_vocab_size, trg_vocab_size, d_model=512, num_layers=6, heads=8, forward_expansion=4, dropout=0.1):
        super().__init__()
        self.encoder_embeddings = Embeddings(d_model, src_vocab_size)
        self.decoder_embeddings = Embeddings(d_model, trg_vocab_size)
        self.positional_encoding = PositionalEncoding(d_model)
        
        self.encoder_blocks = nn.ModuleList([TransformerBlock(d_model, heads, dropout, forward_expansion) for _ in range(num_layers)])
        self.decoder_blocks = nn.ModuleList([TransformerBlock(d_model, heads, dropout, forward_expansion) for _ in range(num_layers)])
        
        self.fc_out = nn.Linear(d_model, trg_vocab_size)
        self.dropout = nn.Dropout(dropout)

    def forward(self, src, trg, src_mask, trg_mask):
        src_embeds = self.dropout(self.positional_encoding(self.encoder_embeddings(src)))
        trg_embeds = self.dropout(self.positional_encoding(self.decoder_embeddings(trg)))
        
        enc_out = src_embeds
        for block in self.encoder_blocks:
            enc_out = block(enc_out, enc_out, enc_out, src_mask)
            
        dec_out = trg_embeds
        for block in self.decoder_blocks:
            # Full transformer implementation requires encoder-decoder attention in block
            # For simplicity of this architecture summary, using standard blocks
            dec_out = block(enc_out, enc_out, dec_out, trg_mask)
            
        return self.fc_out(dec_out)

# Step 6: Dataset Setup and Training Loop Placeholder
def train():
    # Placeholder for 'WMT 2014 English-German' dataset loading
    print("Loading WMT dataset...")
    
    model = Transformer(src_vocab_size=10000, trg_vocab_size=10000)
    optimizer = torch.optim.Adam(model.parameters(), lr=0.0001, betas=(0.9, 0.98), eps=1e-9)
    criterion = nn.CrossEntropyLoss(ignore_index=0) # label smoothing typically implemented here
    
    print("Starting training loop...")
    # for epoch in range(epochs):
    #     for batch in train_loader:
    #         optimizer.zero_grad()
    #         output = model(src, trg, src_mask, trg_mask)
    #         loss = criterion(output, trg_y)
    #         loss.backward()
    #         optimizer.step()
`
};

