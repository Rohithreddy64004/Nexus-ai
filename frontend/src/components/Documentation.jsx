import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Book, Code, Terminal, Zap, Globe, ShieldCheck, 
  Database, Cpu, Activity, Info, AlertTriangle, Scale, BarChart3, ChevronRight 
} from 'lucide-react';

const Documentation = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-300 font-sans selection:bg-blue-500/30 flex overflow-hidden">
      
      {/* --- Floating Table of Contents Sidebar --- */}
      <aside className="w-80 border-r border-white/5 bg-[#030712] p-8 hidden xl:flex flex-col h-screen fixed">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-12 font-black uppercase text-[10px] tracking-widest"
        >
          <ArrowLeft size={16} /> Exit to Console
        </button>

        <nav className="space-y-1">
          <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4">Documentation</p>
          <DocLink label="Model Information" id="overview" active={activeSection === 'overview'} onClick={scrollTo} />
          <DocLink label="Intended Use" id="use-cases" active={activeSection === 'use-cases'} onClick={scrollTo} />
          <DocLink label="How to Use" id="implementation" active={activeSection === 'implementation'} onClick={scrollTo} />
          <DocLink label="Hardware & Software" id="hardware" active={activeSection === 'hardware'} onClick={scrollTo} />
          <DocLink label="Training Data" id="training" active={activeSection === 'training'} onClick={scrollTo} />
          <DocLink label="Quantization" id="quantization" active={activeSection === 'quantization'} onClick={scrollTo} />
          <DocLink label="Benchmarks" id="benchmarks" active={activeSection === 'benchmarks'} onClick={scrollTo} />
          <DocLink label="Responsibility & Safety" id="safety" active={activeSection === 'safety'} onClick={scrollTo} />
          <DocLink label="Ethical Considerations" id="ethics" active={activeSection === 'ethics'} onClick={scrollTo} />
        </nav>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="flex-1 h-screen overflow-y-auto xl:ml-80 scroll-smooth">
        <div className="max-w-4xl mx-auto py-20 px-8">
          
          {/* Header */}
          <header className="mb-20">
            <div className="bg-blue-600/10 p-4 rounded-2xl w-fit mb-6 text-blue-500 border border-blue-500/20">
              <Zap size={32} />
            </div>
            <h1 className="text-6xl font-black text-white tracking-tighter mb-6 uppercase italic">Llama 3.2 Specs</h1>
            <p className="text-xl text-gray-400 leading-relaxed font-medium">Official technical documentation for NexusAI's core model family: Llama 3.2 (1B and 3B sizes).</p>
          </header>

          {/* 1. Model Information */}
          <section id="overview" className="mb-24 pt-12 border-t border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3"><Info className="text-blue-500" /> Model Information</h2>
            <p className="leading-relaxed mb-6">
              The Llama 3.2 collection of multilingual large language models (LLMs) is a collection of pretrained and instruction-tuned generative models in 1B and 3B sizes (text in/text out). Optimized for multilingual dialogue, agentic retrieval, and summarization tasks.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <DataBox label="Developer" value="Meta" />
              <DataBox label="Release Date" value="Sept 25, 2024" />
              <DataBox label="Architecture" value="Optimized Transformer (Auto-regressive)" />
              <DataBox label="Status" value="Static (Offline Dataset)" />
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.05] text-[10px] font-black uppercase text-gray-500 tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Params</th>
                    <th className="px-6 py-4">Context</th>
                    <th className="px-6 py-4">GQA</th>
                    <th className="px-6 py-4">Tokens</th>
                    <th className="px-6 py-4">Cutoff</th>
                  </tr>
                </thead>
                <tbody className="font-medium">
                  <tr className="border-t border-white/5">
                    <td className="px-6 py-4 text-white">3B (3.21B)</td>
                    <td className="px-6 py-4">128k</td>
                    <td className="px-6 py-4 text-blue-400">Yes</td>
                    <td className="px-6 py-4">Up to 9T</td>
                    <td className="px-6 py-4 italic">Dec 2023</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-xs text-gray-500 italic">Supported Languages: English, German, French, Italian, Portuguese, Hindi, Spanish, and Thai.</p>
          </section>

          {/* 2. Intended Use */}
          <section id="use-cases" className="mb-24 pt-12 border-t border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3"><Activity className="text-blue-500" /> Intended Use</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-blue-500 font-bold uppercase text-[10px] tracking-widest mb-3">Target Applications</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Assistant-like chat interfaces</li>
                  <li>• Mobile AI writing assistants</li>
                  <li>• Knowledge retrieval & RAG pipelines</li>
                  <li>• Summarization & query rewriting</li>
                </ul>
              </div>
              <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-2xl">
                <h4 className="text-red-500 font-bold uppercase text-[10px] tracking-widest mb-3 flex items-center gap-2"><AlertTriangle size={12}/> Out of Scope</h4>
                <p className="text-xs leading-relaxed text-gray-400">Violation of laws, regulations, or Llama 3.2 Acceptable Use Policy. Use in unsupported languages beyond research scope.</p>
              </div>
            </div>
          </section>

          {/* 3. Implementation */}
          <section id="implementation" className="mb-24 pt-12 border-t border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3"><Terminal className="text-blue-500" /> How to Use</h2>
            <p className="mb-6 italic">Inference using Transformers library (>= 4.43.0):</p>
            <div className="bg-[#0b0f1a] p-8 rounded-3xl border border-white/5 font-mono text-[13px] text-blue-300 leading-relaxed overflow-x-auto shadow-2xl">
{`import torch
from transformers import pipeline

model_id = "meta-llama/Llama-3.2-3B-Instruct"
pipe = pipeline(
    "text-generation",
    model=model_id,
    torch_dtype=torch.bfloat16,
    device_map="auto",
)

messages = [
    {"role": "system", "content": "You are a pirate chatbot!"},
    {"role": "user", "content": "Who are you?"},
]

outputs = pipe(messages, max_new_tokens=256)
print(outputs[0]["generated_text"][-1])`}
            </div>
          </section>

          {/* 4. Benchmarks */}
          <section id="benchmarks" className="mb-24 pt-12 border-t border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3"><BarChart3 className="text-blue-500" /> Benchmarks</h2>
            <p className="mb-8">Automatic benchmark results for English Text (3B Instruct Model):</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <BenchmarkCard label="MMLU (5-shot)" value="63.4" />
              <BenchmarkCard label="GSM8K (CoT)" value="77.7" />
              <BenchmarkCard label="MATH (CoT)" value="48.0" />
              <BenchmarkCard label="IFEval" value="77.4" />
              <BenchmarkCard label="ARC-C" value="78.6" />
              <BenchmarkCard label="GPQA" value="32.8" />
              <BenchmarkCard label="Nexus" value="34.3" />
              <BenchmarkCard label="Hellaswag" value="69.8" />
            </div>
          </section>

          {/* 5. Quantization */}
          <section id="quantization" className="mb-24 pt-12 border-t border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3"><Database className="text-blue-500" /> Quantization</h2>
            <p className="leading-relaxed mb-6">Our scheme utilizes PyTorch’s ExecuTorch framework for optimized mobile inference.</p>
            <div className="space-y-4">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="font-bold text-white mb-2">4-Bit Groupwise Scheme</h4>
                <p className="text-sm text-gray-500 italic">Quantized weights in all transformer blocks with 8-bit dynamic activations.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="font-bold text-white mb-2">SpinQuant & QLoRA</h4>
                <p className="text-sm text-gray-500 italic">SpinQuant was applied with GPTQ (100 iterations) for rotation matrix fine-tuning.</p>
              </div>
            </div>
          </section>

          {/* 6. Safety */}
          <section id="safety" className="mb-24 pt-12 border-t border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3"><ShieldCheck className="text-blue-500" /> Responsibility & Safety</h2>
            <p className="mb-8">A three-pronged strategy to managing trust & safety risks:</p>
            <div className="space-y-6">
              <SafetySection 
                title="Critical Risk Areas" 
                points={["CBRNE: Chemical/Biological uplift testing completed.", "Child Safety: Expert red-teaming for adversarial goals.", "Cyber Attacks: Ransomware and hacking task automation studies."]} 
              />
              <SafetySection 
                title="System Safeguards" 
                points={["Llama Guard 3: For input/output filtering.", "Prompt Guard: Defending against injection.", "Code Shield: Filtering insecure code snippets."]} 
              />
            </div>
          </section>

          {/* 7. Ethical Considerations */}
          <section id="ethics" className="mb-24 pt-12 border-t border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3"><Scale className="text-blue-500" /> Ethical Considerations</h2>
            <div className="bg-blue-600/5 p-8 rounded-[2.5rem] border border-blue-600/10">
               <p className="text-sm leading-relaxed italic text-gray-400">
                "The core values of Llama 3.2 are openness, inclusivity and helpfulness. It addresses users and their needs as they are, without insertion unnecessary judgment or normativity, while reflecting the understanding that even content that may appear problematic can serve valuable purposes in others."
               </p>
            </div>
          </section>

          <footer className="mt-32 pt-12 border-t border-white/5 text-center">
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">© 2026 NexusAI Platform • Official Meta Llama 3.2 Documentation</p>
          </footer>
        </div>
      </main>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const DocLink = ({ label, id, active, onClick }) => (
  <button 
    onClick={() => onClick(id)}
    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-[12px] font-bold transition-all ${active ? 'bg-blue-600/10 text-blue-500 border border-blue-500/10' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
  >
    {label}
    {active && <ChevronRight size={14} />}
  </button>
);

const DataBox = ({ label, value }) => (
  <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
    <p className="text-[10px] font-black uppercase text-gray-600 mb-1 tracking-widest">{label}</p>
    <p className="text-white font-bold text-sm">{value}</p>
  </div>
);

const BenchmarkCard = ({ label, value }) => (
  <div className="bg-[#0b0f1a] border border-white/5 p-5 rounded-2xl text-center shadow-lg">
    <p className="text-[9px] font-black uppercase text-gray-600 mb-2 tracking-widest">{label}</p>
    <p className="text-xl font-black text-white italic">{value}</p>
  </div>
);

const SafetySection = ({ title, points }) => (
  <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl">
    <h4 className="text-white font-bold mb-4 flex items-center gap-2">{title}</h4>
    <ul className="space-y-3">
      {points.map((p, i) => (
        <li key={i} className="text-xs text-gray-500 flex items-start gap-2">
          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
          {p}
        </li>
      ))}
    </ul>
  </div>
);

export default Documentation;   