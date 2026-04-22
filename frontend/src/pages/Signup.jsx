import React, { useState } from "react";
import { signup } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { UserPlus, Mail, Lock, User, Sparkles, ArrowLeft, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  async function handleSignup() {
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      await signup({ name, email, password });
      setSuccess(true);
      setTimeout(() => navigate("/"), 1200);
    } catch (error) {
      setError("Signup failed. Please try again or use a different email.");
    } finally {
      setLoading(false);
    }
  }

  const inputClasses = "w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-pink-500/50 focus:ring-4 focus:ring-pink-500/5 transition-all duration-300";
  const iconClasses = "absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-pink-400 transition-colors duration-300";

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-[#0f111a] overflow-hidden relative font-['Inter']">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-pink-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass w-full max-w-md p-10 space-y-10 relative z-10"
      >
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex p-4 bg-pink-500/10 text-pink-400 rounded-3xl mb-2"
          >
            <UserPlus size={32} />
          </motion.div>
          <h2 className="text-5xl font-black text-slate-100 tracking-tighter italic">Manifest</h2>
          <p className="text-slate-500 text-sm font-medium tracking-wide">Enter the ethereal stream of Aura.</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-medium"
          >
            <ShieldCheck size={16} className="text-rose-400" />
            {error}
          </motion.div>
        )}
        {success && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xs font-medium"
          >
            <Sparkles size={16} className="text-emerald-400" />
            Signup successful! Redirecting to login...
          </motion.div>
        )}

        <div className="space-y-6">
          <div className="space-y-2 group">
            <label className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] ml-1">Identity Name</label>
            <div className="relative">
              <User className={iconClasses} size={18} />
              <input
                type="text"
                placeholder="Ethereal Voyager"
                className={inputClasses}
                onChange={(e) => setName(e.target.value)}
                autoComplete="username"
                aria-label="Name"
              />
            </div>
          </div>

          <div className="space-y-2 group">
            <label className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] ml-1">Frequency Email</label>
            <div className="relative">
              <Mail className={iconClasses} size={18} />
              <input
                type="email"
                placeholder="voyager@aura.com"
                className={inputClasses}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                aria-label="Email"
              />
            </div>
          </div>

          <div className="space-y-2 group">
            <label className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] ml-1">Security Keyphrase</label>
            <div className="relative">
              <Lock className={iconClasses} size={18} />
              <input
                type="password"
                placeholder="••••••••"
                className={inputClasses}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                aria-label="Password"
              />
            </div>
          </div>

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-5 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-white rounded-[1.5rem] font-black transition-all shadow-2xl shadow-indigo-500/30 group active:scale-95"
            aria-busy={loading}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
            )}
            <span className="uppercase tracking-widest text-sm">
              {loading ? "Manifesting..." : "Initialize Identity"}
            </span>
          </button>
        </div>

        <div className="pt-4 border-t border-white/5 space-y-6">
          <div className="flex items-center gap-3 justify-center text-[11px] text-slate-600 italic">
            <ShieldCheck size={14} className="text-emerald-500/50" />
            End-to-end synchronized sanctuary
          </div>

          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 w-full text-xs font-bold text-slate-500 hover:text-indigo-400 transition-all group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            RETURN TO ENTRY
          </button>
        </div>
      </motion.div>
    </div>
  );
}
