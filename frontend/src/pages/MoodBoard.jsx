import React, { useState, useEffect } from "react";
import {
  getBoardItems,
  uploadBoardImage,
  deleteBoardItem
} from "../api/moodboard";
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Maximize2,
  CloudUpload,
  Sparkles,
  Layers,
  RefreshCw,
  Heart,
  Share2
} from "lucide-react";

export default function MoodBoard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const token = localStorage.getItem("token");
      const res = await getBoardItems(token);
      setItems(res.data || []);
    } catch (err) {
      console.error("Failed to load mood board", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);
      await uploadBoardImage(formData, token);
      load();
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to remove this inspiration?")) return;
    try {
      const token = localStorage.getItem("token");
      await deleteBoardItem(id, token);
      setItems(items.filter(item => item._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40">
        <div className="w-16 h-16 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin mb-6" />
        <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Summoning your visual soul...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto space-y-12 animate-in fade-in slide-in-from-top-4 duration-1000">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 bg-[#1e202f]/40 p-10 rounded-[3rem] border border-white/5 backdrop-blur-2xl">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-indigo-400 font-bold tracking-[0.2em] uppercase text-xs">
            <Sparkles size={16} />
            Visual Curations
          </div>
          <h2 className="text-5xl lg:text-6xl font-black text-slate-100 tracking-tighter flex items-center gap-4">
            Aura Gallery
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
            A high-fidelity sanctuary for the visions and fragments of light that define your journey.
            Upload fragments that resonate with your current frequency.
          </p>
        </div>

        <label className={`
          flex items-center gap-4 px-10 py-5 bg-indigo-500 hover:bg-indigo-600 
          text-white rounded-[2rem] font-black cursor-pointer transition-all 
          hover:scale-105 active:scale-95 shadow-2xl shadow-indigo-500/40
          group ${uploading ? "opacity-50 pointer-events-none" : ""}
        `}>
          {uploading ? <RefreshCw className="animate-spin" size={24} /> : <CloudUpload size={24} className="group-hover:-translate-y-1 transition-transform" />}
          <span className="tracking-tight uppercase text-sm">
            {uploading ? "Ascending..." : "New Inspiration"}
          </span>
          <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
        </label>
      </header>

      {items.length === 0 ? (
        <div className="glass p-32 text-center space-y-10 border-dashed border-2 border-white/5 bg-white/[0.01]">
          <div className="w-32 h-32 bg-indigo-500/10 text-indigo-400 rounded-[3.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/10 border border-white/5">
            <ImageIcon size={64} />
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-slate-100 tracking-tight">Your Canvas is Open</h3>
            <p className="text-slate-500 max-w-sm mx-auto text-lg leading-relaxed">
              Start collecting visions that speak to your inner state. Your first uploaded light fragment will appear here.
            </p>
          </div>
          <label className="inline-flex items-center gap-4 px-12 py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-3xl font-bold cursor-pointer transition-all group">
            <Plus size={24} className="group-hover:rotate-90 transition-transform duration-500" />
            Begin Curation
            <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
          </label>
        </div>
      ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
          {items.map((item) => (
            <div
              key={item._id}
              className="glass glass-hover break-inside-avoid relative group overflow-hidden bg-white/[0.02] border-white/10 shadow-2xl hover:shadow-indigo-500/10"
            >
              <img
                src={item.image_url}
                alt="Inspiration"
                className="w-full h-auto object-cover transition-all duration-1000 group-hover:scale-110 group-hover:blur-[2px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <div className="flex justify-between items-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex gap-3">
                    <button className="p-3 bg-white/10 hover:bg-indigo-500 border border-white/10 rounded-2xl text-white backdrop-blur-xl transition-all hover:scale-110 active:scale-90">
                      <Heart size={20} />
                    </button>
                    <button className="p-3 bg-white/10 hover:bg-indigo-500 border border-white/10 rounded-2xl text-white backdrop-blur-xl transition-all hover:scale-110 active:scale-90">
                      <Share2 size={20} />
                    </button>
                  </div>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="p-3 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white rounded-2xl backdrop-blur-xl transition-all border border-rose-500/20 hover:scale-110 active:scale-90"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
