import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Key, Trash2, Copy, Check, LayoutDashboard, MessageSquare, 
  Loader2, Cpu, Send, BarChart3, ShieldCheck, BookOpen, Database, Sparkles, Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = "http://localhost:8000/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  const [user] = useState({
    username: localStorage.getItem('username') || 'Developer',
    email: localStorage.getItem('email') || ''
  });

  const [stats, setStats] = useState({ total_requests: 0, active_keys: 0, tokens_consumed: "0", status: "Online" });
  const [keys, setKeys] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [newKeyLabel, setNewKeyLabel] = useState('');
  const [newlyCreatedKey, setNewlyCreatedKey] = useState(null);

  const getAuthHeader = useCallback(() => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  }), []);

  const fetchDashboardData = useCallback(async () => {
    try {
      const [keysRes, statsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/keys/`, getAuthHeader()),
        axios.get(`${API_BASE_URL}/usage/stats`, getAuthHeader())
      ]);
      setKeys(keysRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  }, [getAuthHeader]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
        navigate('/login');
        return;
    }
    fetchDashboardData();
  }, [activeTab, navigate, fetchDashboardData]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const generateKey = async () => {
    if (!newKeyLabel) return;
    setIsGenerating(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/keys/generate`, { label: newKeyLabel }, getAuthHeader());
      setNewlyCreatedKey(res.data.api_key);
      fetchDashboardData();
    } catch (err) {
      alert("Failed to create key");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 flex font-sans overflow-hidden">
      <aside className="w-72 border-r border-white/5 bg-[#030712] p-8 hidden lg:flex flex-col h-screen fixed">
        <div className="flex items-center gap-3 mb-12 cursor-pointer" onClick={() => setActiveTab('overview')}>
          <div className="bg-blue-600 p-2 rounded-xl"><Cpu size={22} className="text-white" /></div>
          <span className="text-xl font-black tracking-tighter uppercase italic text-white">NexusAI</span>
        </div>
        <nav className="space-y-1.5 flex-1">
          <SideItem icon={<LayoutDashboard size={18} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SideItem icon={<MessageSquare size={18} />} label="Model Playground" active={activeTab === 'playground'} onClick={() => setActiveTab('playground')} />
          <SideItem icon={<BarChart3 size={18} />} label="Usage Metrics" active={activeTab === 'metrics'} onClick={() => setActiveTab('metrics')} />
          <SideItem icon={<Key size={18} />} label="API Credentials" active={activeTab === 'keys'} onClick={() => setActiveTab('keys')} />
          <SideItem icon={<ShieldCheck size={18} />} label="Security" active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
          <div className="h-px bg-white/5 my-6" />
          <SideItem icon={<BookOpen size={18} />} label="Documentation" onClick={() => navigate('/docs')} />
        </nav>
        <div className="bg-white/[0.03] border border-white/5 rounded-3xl p-5 mt-auto text-white">
          <div className="flex items-center gap-3 mb-4">
             <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold">{user.username[0].toUpperCase()}</div>
             <div className="overflow-hidden">
               <p className="text-sm font-bold truncate">{user.username}</p>
               <p className="text-[10px] text-gray-500 font-bold truncate uppercase">{user.email}</p>
             </div>
          </div>
          <button onClick={handleLogout} className="w-full py-2.5 text-[10px] font-black text-gray-500 hover:text-red-400 bg-white/5 rounded-xl transition-all uppercase tracking-widest">Sign Out</button>
        </div>
      </aside>

      <main className="flex-1 h-screen overflow-y-auto bg-[#030712] lg:ml-72">
        <div className="p-8 lg:p-12 max-w-6xl mx-auto">
          {activeTab === 'overview' && <OverviewView stats={stats} user={user} />}
          {activeTab === 'playground' && <PlaygroundView getAuthHeader={getAuthHeader} />}
          {activeTab === 'metrics' && <MetricsView stats={stats} />}
          {activeTab === 'keys' && <KeysView keys={keys} setShowModal={setShowKeyModal} refresh={fetchDashboardData} getAuthHeader={getAuthHeader} />}
          {activeTab === 'security' && <SecurityView user={user} />}
        </div>
      </main>

      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#0b0f1a] border border-white/10 w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl relative">
            {!newlyCreatedKey ? (
              <>
                <h3 className="text-2xl font-bold mb-2">New Secret Key</h3>
                <input type="text" placeholder="Key Label..." value={newKeyLabel} onChange={(e) => setNewKeyLabel(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 mb-8 text-white focus:ring-2 focus:ring-blue-500/50 outline-none" />
                <div className="flex gap-4">
                  <button onClick={() => setShowKeyModal(false)} className="flex-1 font-bold text-gray-500 text-xs uppercase tracking-widest hover:text-white">Cancel</button>
                  <button onClick={generateKey} disabled={isGenerating} className="flex-1 bg-blue-600 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center justify-center text-white">
                    {isGenerating ? <Loader2 className="animate-spin" size={16}/> : "Generate"}
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <Check className="mx-auto text-green-500 mb-6 bg-green-500/10 p-2 rounded-full" size={50} />
                <h3 className="text-xl font-bold mb-4 text-white">Key Created</h3>
                <div className="bg-black/40 border border-white/5 p-4 rounded-2xl flex items-center justify-between mb-8">
                  <code className="text-blue-400 text-xs font-mono truncate mr-4">{newlyCreatedKey}</code>
                  <button onClick={() => navigator.clipboard.writeText(newlyCreatedKey)}><Copy size={18} /></button>
                </div>
                <button onClick={() => { setShowKeyModal(false); setNewlyCreatedKey(null); setNewKeyLabel(''); }} className="w-full bg-white text-black py-4 rounded-2xl font-bold uppercase text-xs hover:bg-gray-200 transition-all">Done</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// --- View Sub-Components ---
const OverviewView = ({ stats, user }) => (
  <div className="animate-in fade-in duration-500">
    <header className="mb-12">
      <h1 className="text-4xl font-black tracking-tighter mb-2 italic uppercase text-white">Console</h1>
      <p className="text-gray-500 font-medium">Welcome back, {user.username}. LLaMA status: {stats.status}.</p>
    </header>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-white">
      <StatBox label="Total Calls" value={stats.total_requests} />
      <StatBox label="Tokens Used" value={stats.tokens_consumed} />
      <StatBox label="Active Keys" value={stats.active_keys} />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ModelNode name="saireddy64/nexusai-llama" status="Active" active={true} />
      <ModelNode name="nexus-vision-v1" status="Coming Soon" active={false} />
    </div>
  </div>
);

const PlaygroundView = ({ getAuthHeader }) => {
  const [messages, setMessages] = useState([{ role: 'ai', content: 'Sandbox ready. Ask anything...' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEnd = useRef(null);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const currentInput = input;
    setMessages([...messages, { role: 'user', content: currentInput }]);
    setInput('');
    setLoading(true);
    try {
        const res = await axios.post(`${API_BASE_URL}/chat/query`, { prompt: currentInput }, getAuthHeader());
        const content = res.data.answer || res.data.error || "Model returned an error.";
        setMessages(prev => [...prev, { role: 'ai', content: typeof content === 'string' ? content : JSON.stringify(content) }]);
    } catch (err) {
        setMessages(prev => [...prev, { role: 'ai', content: "Failed to connect to model." }]);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  return (
    <div className="h-[75vh] flex flex-col bg-[#0b0f1a] border border-white/5 rounded-[2.5rem] overflow-hidden">
      <div className="p-6 border-b border-white/5 text-blue-500 uppercase font-black text-[10px] tracking-widest flex items-center gap-2">
        <Sparkles size={14} /> nexus-llama-3.2
      </div>
      <div className="flex-1 overflow-y-auto p-8 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-5 rounded-3xl max-w-[85%] text-sm ${m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white/5 border border-white/10 text-gray-300 rounded-tl-none'}`}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && <div className="flex justify-start"><div className="bg-white/5 p-4 rounded-2xl"><Loader2 className="animate-spin text-gray-600" size={16}/></div></div>}
        <div ref={chatEnd} />
      </div>
      <div className="p-6 border-t border-white/5">
        <div className="relative">
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && sendMessage()} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-white outline-none focus:ring-2 focus:ring-blue-500/50" placeholder="Type a message..." />
          <button onClick={sendMessage} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-xl text-white"><Send size={18} /></button>
        </div>
      </div>
    </div>
  );
};

const MetricsView = ({ stats }) => (
  <div className="text-center py-20 bg-[#0b0f1a] border border-white/5 rounded-[2.5rem]">
    <BarChart3 className="mx-auto text-blue-500 mb-6" size={60} />
    <h2 className="text-5xl font-black text-white mb-4 tracking-tighter italic">{stats.total_requests}</h2>
    <p className="text-gray-500 uppercase text-xs font-black tracking-widest mb-10">Total Calls Processed</p>
    <div className="max-w-md mx-auto h-2 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-blue-600 w-[60%] shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
    </div>
    <p className="mt-8 text-[10px] font-black text-gray-600 uppercase">Usage: {stats.tokens_consumed} tokens</p>
  </div>
);

const KeysView = ({ keys, setShowModal, refresh, getAuthHeader }) => {
    const deleteKey = async (id) => {
        if (!window.confirm("Revoke this key?")) return;
        try { await axios.delete(`${API_BASE_URL}/keys/${id}`, getAuthHeader()); refresh(); } catch (err) { alert("Delete failed"); }
    };
    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black uppercase italic text-white tracking-tighter">API Keys</h2>
                <button onClick={() => setShowModal(true)} className="bg-blue-600 px-6 py-2 rounded-xl text-[10px] font-black uppercase text-white tracking-widest transition-all">+ New Key</button>
            </div>
            <div className="bg-[#0b0f1a] border border-white/5 rounded-[2.5rem] overflow-hidden text-white">
                <table className="w-full text-left">
                    <thead className="bg-white/[0.02] text-[10px] uppercase text-gray-500 font-black tracking-widest">
                        <tr><th className="px-8 py-5">Label</th><th className="px-8 py-5">Key</th><th className="px-8 py-5 text-right">Action</th></tr>
                    </thead>
                    <tbody>
                        {keys.map(k => (
                            <tr key={k.id} className="border-t border-white/5 group hover:bg-white/[0.01]">
                                <td className="px-8 py-5 font-bold uppercase text-blue-400">{k.label}</td>
                                <td className="px-8 py-5"><code className="text-gray-500 font-mono text-xs">{k.display_key || k.key}</code></td>
                                <td className="px-8 py-5 text-right"><button onClick={() => deleteKey(k.id)} className="text-gray-700 hover:text-red-500 p-2"><Trash2 size={16} /></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const SecurityView = ({ user }) => (
    <div className="max-w-2xl space-y-4">
        <h2 className="text-2xl font-black uppercase italic text-white tracking-tighter mb-8">Security</h2>
        <div className="bg-[#0b0f1a] p-8 rounded-[2rem] border border-white/5 flex items-center justify-between">
            <div><h4 className="font-bold text-white mb-1">Rotate Console Secret</h4><p className="text-xs text-gray-600">Update password for {user.email}</p></div>
            <button className="bg-white/5 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase">Update</button>
        </div>
    </div>
);

// --- Atomic Components ---
const SideItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl cursor-pointer transition-all ${active ? 'bg-blue-600/10 text-blue-500 border border-blue-500/10' : 'text-gray-500 hover:bg-white/5 hover:text-white'}`}>
    {icon} <span className="text-[13px] font-bold uppercase tracking-widest">{label}</span>
  </div>
);

const StatBox = ({ label, value }) => (
  <div className="bg-[#0b0f1a] border border-white/5 p-8 rounded-[2.5rem] shadow-xl hover:border-blue-500/20 transition-all">
    <p className="text-[10px] font-black uppercase text-gray-600 tracking-widest mb-3">{label}</p>
    <h3 className="text-4xl font-black italic">{value}</h3>
  </div>
);

const ModelNode = ({ name, status, active }) => (
  <div className={`p-6 rounded-[2.5rem] border flex items-center justify-between ${active ? 'bg-[#0b0f1a] border-white/5' : 'border-dashed border-white/5 opacity-40 grayscale'}`}>
    <div className="flex items-center gap-4 text-white">
      <div className={`p-3 rounded-2xl ${active ? 'bg-blue-600/10 text-blue-500' : 'bg-white/5'}`}><Database size={20} /></div>
      <h4 className="font-bold text-xs tracking-tighter uppercase italic">{name}</h4>
    </div>
    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${active ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-white/5 text-gray-600'}`}>{status}</span>
  </div>
);

export default Dashboard;