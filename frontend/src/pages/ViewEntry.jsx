import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEntryById } from "../api/entries";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Quote,
  Tag,
  Share2,
  Bookmark
} from "lucide-react";

export default function ViewEntry() {
  const { entry_id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (entry_id) loadEntry();
  }, [entry_id]);

  async function loadEntry() {
    try {
      const res = await getEntryById(entry_id);
      setEntry(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
    </div>
  );

  if (!entry) return (
    <div className="glass p-12 text-center space-y-4">
      <h3 className="text-xl font-bold text-slate-200">Reflection Muted</h3>
      <p className="text-slate-400">This moment seems to have faded from the sanctuary.</p>
      <button onClick={() => navigate("/journal")} className="text-indigo-400 font-bold hover:underline">Return to Archive</button>
    </div>
  );

  const formattedDate = new Date(entry.date || entry.created_at).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-center">
        <button
          onClick={() => navigate("/journal")}
          className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors font-medium group"
        >
          <div className="p-2 bg-white/5 group-hover:bg-indigo-500/10 rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </div>
          Back to Archive
        </button>

        <div className="flex gap-2">
          <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-slate-200 transition-all">
            <Bookmark size={20} />
          </button>
          <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-slate-200 transition-all">
            <Share2 size={20} />
          </button>
        </div>
      </header>

      <article className="glass p-10 md:p-16 space-y-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Quote size={120} className="text-indigo-400" />
        </div>

        <div className="space-y-4 relative">
          <div className="flex items-center gap-2 text-indigo-400 text-sm font-bold uppercase tracking-widest">
            <Tag size={14} />
            {entry.mood || "Neutral Resonance"}
          </div>
          <h1 className="text-5xl font-extrabold text-slate-100 leading-tight">
            {entry.title}
          </h1>
          <div className="flex items-center gap-6 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              {formattedDate}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              5 min read
            </div>
          </div>
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-xl text-slate-300 leading-relaxed font-serif italic border-l-4 border-indigo-500/30 pl-8">
            {entry.content}
          </p>
        </div>

        <div className="pt-12 border-t border-white/5 flex justify-between items-center text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500" />
            <span className="text-sm font-medium">Recorded in your sanctuary</span>
          </div>
          <Sparkles size={20} className="text-indigo-400/30" />
        </div>
      </article>
    </div>
  );
}
