import React, { useState } from 'react';
import { Cpu, Mail, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1. Send Login request to FastAPI
      const response = await axios.post('http://localhost:8000/api/auth/login', {
        email: email,
        password: password
      });

      // 2. Extract token and user details from response
      const { access_token, user } = response.data;

      // 3. IMPORTANT: Save all user data so the Dashboard can find it
      localStorage.setItem('token', access_token);
      localStorage.setItem('username', user.username);
      localStorage.setItem('email', user.email); // <--- THIS FIXES THE DASHBOARD ISSUE

      console.log("Login successful for:", user.email);

      // 4. Redirect to the Dashboard
      navigate('/dashboard');
      
    } catch (err) {
      // Handle errors (Invalid credentials, server down, etc.)
      const errorMessage = err.response?.data?.detail || "Invalid email or password. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex flex-col justify-center items-center px-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-600/10 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-60 h-60 bg-indigo-600/10 blur-[100px] rounded-full -z-10" />

      <div className="w-full max-w-md z-10">
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 mb-4 group">
            <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-blue-600/20">
              <Cpu size={28} className="text-white" />
            </div>
            <span className="text-2xl font-black text-white tracking-tighter uppercase">NexusAI</span>
          </Link>
          <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
          <p className="text-gray-500 text-sm mt-2">Enter your details to access your console</p>
        </div>

        <div className="bg-white/[0.03] border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl shadow-2xl">
          
          {/* Error Message Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm animate-pulse">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-gray-700" 
                  placeholder="name@company.com" 
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2 ml-1">Secret Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-gray-700" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 mt-4 uppercase text-xs tracking-widest shadow-xl shadow-blue-600/20 active:scale-[0.98]"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>Sign In to Console <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-500 text-sm mt-10 font-medium">
          Don't have an account? {' '}
          <Link to="/register" className="text-blue-500 font-bold hover:text-blue-400 transition-colors underline-offset-8 hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;