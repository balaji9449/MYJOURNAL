import React from "react";
import { useNavigate } from "react-router-dom";
import { deleteEntry } from "../api/entries";
import { Calendar, ChevronRight, Trash2, Quote } from "lucide-react";

export default function EntryCard({ entry, onDelete }) {
  const navigate = useNavigate();

  const preview =
    (entry.content || "").length > 180
      ? (entry.content || "").substring(0, 180) + "..."
      : (entry.content || "");

  const formattedDate = entry.date
    ? new Date(entry.date).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    : "Unrecorded Date";

  async function handleDelete(e) {
    e.stopPropagation();
    if (!confirm("Are you sure you want to erase this memory?")) return;

    try {
      await deleteEntry(entry._id);
      onDelete(entry._id);
    } catch (err) {
      console.error("Delete failed", err);
    }
  }

  return (
    <div
      onClick={() => navigate(`/entry/${entry._id}`)}
      className="glass glass-hover p-6 group cursor-pointer relative overflow-hidden transition-all duration-300"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50 group-hover:bg-indigo-500 transition-colors" />

      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
            <Calendar size={12} />
            {formattedDate}
          </div>
          <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
            {entry.title || "Untitled Reflection"}
          </h3>
        </div>

        <button
          onClick={handleDelete}
          className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="relative">
        <Quote className="absolute -left-2 -top-2 text-white/5" size={40} />
        <p className="text-slate-400 leading-relaxed pl-4 line-clamp-2 italic">
          {preview}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm">
        <div className="flex gap-2">
          {entry.mood && (
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
              {entry.mood}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-indigo-400 font-semibold group-hover:gap-2 transition-all">
          Read Entry <ChevronRight size={16} />
        </div>
      </div>
    </div>
  );
}
