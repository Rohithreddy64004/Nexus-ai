import React from 'react';
import { Link } from 'react-router-dom'; // Added Link for navigation
import { 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Database, 
  Key, 
  Terminal, 
  Github, 
  ArrowRight,
  BarChart3,
  Globe
} from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-blue-500/30">
      {/* --- Navigation --- */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Cpu size={22} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight">Nexus<span className="text-blue-500">AI</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-sm text-gray-400 font-medium">
          <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
          <a href="#api" className="hover:text-blue-400 transition-colors">API Docs</a>
          <a href="#stack" className="hover:text-blue-400 transition-colors">Stack</a>
        </div>
        <div className="flex gap-4">
          {/* Navigation to Login */}
          <Link to="/login">
            <button className="px-5 py-2 text-sm font-semibold border border-white/10 rounded-full hover:bg-white/5 transition-all">
              Login
            </button>
          </Link>
          {/* Navigation to Register */}
          <Link to="/register">
            <button className="px-5 py-2 text-sm font-semibold bg-blue-600 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-900/20 transition-all">
              Get Started
            </button>
          </Link>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative px-6 pt-20 pb-32 overflow-hidden">
        {/* Abstract Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />

        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[13px] font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Fine-tuned LLaMA 3.2 Now Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            Deploy Private AI <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-600 bg-clip-text text-transparent italic">
              In Seconds.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The full-stack platform for fine-tuned LLaMA models. 
            Integrated RAG, API management, and real-time usage tracking 
            built for modern developers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Hero CTA to Register */}
            <Link to="/register" className="w-full sm:w-auto">
              <button className="w-full px-8 py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all group">
                Get Your API Key <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
              <Github size={18} /> Documentation
            </button>
          </div>
        </div>
      </section>

      {/* --- Tech Stack Marquee --- */}
      <section id="stack" className="py-12 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-gray-500 mb-8">
            Powering your intelligence with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {['FastAPI', 'LLaMA 3.2', 'MongoDB', 'Qdrant', 'LangChain', 'Docker', 'React'].map((tech) => (
              <span key={tech} className="text-lg font-bold tracking-tighter cursor-default">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* --- Features Grid --- */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to scale</h2>
          <p className="text-gray-400">Production-ready AI infrastructure, out of the box.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<Zap size={24} className="text-yellow-400" />}
            title="LoRA Fine-tuning"
            desc="Models optimized on 5,000+ instruction samples for high-accuracy response generation."
          />
          <FeatureCard 
            icon={<Database size={24} className="text-blue-400" />}
            title="RAG Pipeline"
            desc="Seamless document interaction using Qdrant Vector DB and LangChain orchestrations."
          />
          <FeatureCard 
            icon={<Key size={24} className="text-purple-400" />}
            title="API Ecosystem"
            desc="Generate, revoke, and track API keys with built-in JWT security and rate limiting."
          />
          <FeatureCard 
            icon={<BarChart3 size={24} className="text-green-400" />}
            title="Usage Analytics"
            desc="Monitor your token consumption and request frequency in real-time."
          />
          <FeatureCard 
            icon={<ShieldCheck size={24} className="text-red-400" />}
            title="Secure Auth"
            desc="Robust user authentication and protected endpoints for production safety."
          />
          <FeatureCard 
            icon={<Globe size={24} className="text-indigo-400" />}
            title="Scalable Inference"
            desc="Deployed on HuggingFace for low-latency response times across the globe."
          />
        </div>
      </section>

      {/* --- API Preview Section --- */}
      <section id="api" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto bg-gradient-to-b from-blue-600/10 to-transparent border border-white/10 rounded-[2.5rem] p-8 md:p-16 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mb-6 text-blue-400">
              <Terminal size={24} />
            </div>
            <h2 className="text-3xl font-bold mb-6">Developer-First Integration</h2>
            <p className="text-gray-400 mb-8 text-lg">
              NexusAI mimics the OpenAI SDK pattern, making it a drop-in replacement 
              for your existing AI applications. Just point your base URL to our FastAPI backend.
            </p>
            <div className="space-y-4">
              {['Standardized JSON outputs', 'Sub-second response latency', 'Customizable system prompts'].map((text, i) => (
                <div key={i} className="flex items-center gap-3 font-medium text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-[#0b0f1a] rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-mono text-sm">
              <div className="bg-white/5 px-4 py-3 flex justify-between items-center border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                </div>
                <span className="text-gray-500 text-xs">nexus_client.py</span>
              </div>
              <div className="p-6 overflow-x-auto">
                <pre className="text-blue-300">
                  <code>{`import requests

# Your NexusAI fine-tuned endpoint
URL = "https://api.nexusai.dev/v1/chat"
HEADERS = { "X-API-KEY": "nx_live_823..." }

payload = {
    "model": "llama-3.2-3b-nexus",
    "messages": [{"role": "user", "content": "How's the RAG?"}],
    "stream": False
}

response = requests.post(URL, json=payload, headers=HEADERS)
print(response.json()['choices'][0]['text'])`}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 border-t border-white/5 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Cpu size={20} className="text-blue-500" />
          <span className="font-bold">NexusAI</span>
        </div>
        <p className="text-gray-500 text-sm">
          © 2024 NexusAI
        </p>
      </footer>
    </div>
  );
};

// --- Reusable Feature Card Component ---
const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-blue-500/20 hover:bg-white/[0.04] transition-all duration-300 group">
    <div className="mb-6 inline-block p-3 bg-white/5 rounded-2xl group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default Home;