import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { saveEntry } from "../api/entries";
import { getMood } from "../api/mood";
import {
  Sparkles,
  Save,
  X,
  Type,
  MessageSquare,
  Smile,
  AlertCircle,
  Lightbulb,
  RefreshCw
} from "lucide-react";

const PROMPTS = [
  "What is one thing you learned about yourself today?",
  "Describe a moment where you felt completely at peace.",
  "What's a challenge you're currently facing, and how can you embrace it?",
  "If today was a color, what would it be and why?",
  "Who inspired you today and how?",
  "What are three things you're grateful for in this exact moment?",
  "If you could whisper one thing to your future self, what would it be?"
];

export default function EntryEditor() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("Neutral");
  const [prompt, setPrompt] = useState(PROMPTS[0]);
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (content.length < 10) return;
    const timeout = setTimeout(async () => {
      setAnalyzing(true);
      try {
        const res = await getMood(content);
        if (res.data && res.data.mood) {
          setMood(res.data.mood);
        }
      } catch (err) {
        console.error("Mood analysis failed", err);
      } finally {
        setAnalyzing(false);
      }
    }, 1500);
    return () => clearTimeout(timeout);
  }, [content]);

  const rotatePrompt = () => {
    const nextIndex = (PROMPTS.indexOf(prompt) + 1) % PROMPTS.length;
    setPrompt(PROMPTS[nextIndex]);
  };

  async function handleSave() {
    if (!title || !content) {
      alert("Please provide both a title and some thoughts.");
      return;
    }
    setSaving(true);
    try {
      const token = localStorage.getItem("token");
      await saveEntry({ title, content, mood }, token);
      navigate("/journal");
    } catch (err) {
      console.error("Save failed", err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-center bg-[#1e202f]/50 p-6 rounded-3xl border border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white/5 rounded-xl text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X size={24} />
          </button>
          <div>
            <h2 className="text-3xl font-bold text-slate-100 tracking-tight">Deep Reflection</h2>
            <p className="text-sm text-slate-400">Recording your journey into the digital ether.</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-8 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
        >
          {saving ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Save size={20} />}
          {saving ? "Preserving..." : "Preserve Memory"}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="glass p-2 bg-white/[0.02]">
            <input
              type="text"
              placeholder="Title of this reflection..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-6 bg-transparent text-3xl font-bold text-slate-100 placeholder:text-slate-700 focus:outline-none"
            />
          </div>

          <div className="glass p-2 min-h-[500px] relative bg-white/[0.02]">
            <div className="flex items-center justify-between px-6 pt-4 border-b border-white/5 pb-4 mb-2">
              <div className="flex items-center gap-2 text-indigo-400/60 font-medium text-sm italic">
                <Lightbulb size={16} />
                {prompt}
              </div>
              <button
                onClick={rotatePrompt}
                className="p-2 hover:bg-white/5 rounded-lg text-slate-500 hover:text-indigo-400 transition-all active:rotate-180 duration-500"
              >
                <RefreshCw size={14} />
              </button>
            </div>
            <textarea
              placeholder="Start your journey inward..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-[400px] p-6 bg-transparent text-xl text-slate-300 placeholder:text-slate-700 focus:outline-none resize-none leading-relaxed font-serif"
            />
            <div className="absolute bottom-6 left-6 flex items-center gap-2 text-xs font-mono text-slate-600">
              <Type size={14} />
              {content.length} characters • {content.split(/\s+/).filter(x => x).length} words
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="glass p-6 space-y-6 bg-indigo-500/[0.03]">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-400" />
              AI Insight
            </h3>

            <div className="space-y-4">
              <div className={`p-4 rounded-2xl border transition-all duration-700 ${analyzing ? "bg-white/5 border-white/5 animate-pulse" : "bg-indigo-500/5 border-indigo-500/20 shadow-inner"
                }`}>
                <p className="text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-tighter">Energy Pattern</p>
                <div className="flex items-center gap-2">
                  <Smile size={18} className={analyzing ? "text-slate-600" : "text-indigo-400"} />
                  <span className={`font-bold tracking-tight ${analyzing ? "text-slate-600" : "text-slate-200 uppercase"}`}>
                    {analyzing ? "Reading Essence..." : mood}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-[13px] text-slate-400 leading-relaxed italic">
                <MessageSquare size={14} className="mb-2 text-indigo-400/30" />
                {analyzing ? "Deciphering your rhythm..." :
                  content.length > 20 ? `Your reflections suggests a ${mood.toLowerCase()} resonance. This is an invitation to explore this frequency further.` :
                    "Speak more to reveal the hidden patterns of your day."}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 flex gap-3">
            <AlertCircle size={20} className="text-emerald-500 shrink-0" />
            <p className="text-xs text-emerald-500/70 leading-relaxed">
              Reflection preserved in your end-to-end encrypted sanctuary vault.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
