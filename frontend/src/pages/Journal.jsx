import React, { useState, useEffect, useMemo } from "react";
import { getEntries } from "../api/entries";
import EntryCard from "../components/EntryCard";
import { BookOpen, Search, Filter, Plus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Journal() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [moodFilter, setMoodFilter] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const token = localStorage.getItem("token");
      const res = await getEntries(token);
      setEntries(res.data || []);
    } catch (err) {
      console.error("Failed to load entries", err);
    } finally {
      setLoading(false);
    }
  }

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      const matchesSearch = entry.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.content?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMood = moodFilter === "All" || entry.mood?.toLowerCase() === moodFilter.toLowerCase();
      return matchesSearch && matchesMood;
    });
  }, [entries, searchQuery, moodFilter]);

  function removeEntry(id) {
    setEntries((prev) => prev.filter((entry) => entry._id !== id));
  }

  const moodOptions = ["All", "Happy", "Content", "Neutral", "Sad", "Stressed", "Angry"];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-100 flex items-center gap-3">
            <BookOpen className="text-indigo-400" size={32} />
            Journal Chronicles
          </h2>
          <p className="text-slate-400 mt-2">Capture your thoughts, one bloom at a time.</p>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Search entries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 bg-white/5 border border-white/10 rounded-2xl text-slate-200 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="relative group">
            <select
              value={moodFilter}
              onChange={(e) => setMoodFilter(e.target.value)}
              className="appearance-none p-3 pl-4 pr-10 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-slate-200 transition-colors focus:outline-none focus:border-indigo-500/50 cursor-pointer"
            >
              {moodOptions.map(m => <option key={m} value={m} className="bg-[#1e202f]">{m}</option>)}
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
          </div>

          <button
            onClick={() => navigate("/editor")}
            className="p-3 bg-indigo-500 text-white rounded-2xl hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            <Plus size={20} />
          </button>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4" />
          <p className="text-slate-500 font-medium">Unfolding your stories...</p>
        </div>
      ) : filteredEntries.length === 0 ? (
        <div className="glass p-12 text-center space-y-4">
          <div className="w-20 h-20 bg-indigo-500/10 text-indigo-400 rounded-3xl flex items-center justify-center mx-auto">
            {searchQuery || moodFilter !== "All" ? <Filter size={40} /> : <BookOpen size={40} />}
          </div>
          <h3 className="text-xl font-semibold text-slate-200">
            {searchQuery || moodFilter !== "All" ? "No echoes found" : "The first page awaits"}
          </h3>
          <p className="text-slate-400 max-w-sm mx-auto">
            {searchQuery || moodFilter !== "All"
              ? "We couldn't find any reflections matching your criteria."
              : "Your journey is a story worth telling. Start your first entry today."}
          </p>
          {(searchQuery || moodFilter !== "All") ? (
            <button
              onClick={() => { setSearchQuery(""); setMoodFilter("All"); }}
              className="mt-4 px-6 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 rounded-xl transition-all"
            >
              Clear Filters
            </button>
          ) : (
            <button
              onClick={() => navigate("/editor")}
              className="mt-4 px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl transition-all shadow-lg shadow-indigo-500/20"
            >
              Start Writing
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredEntries.map((e) => (
            <EntryCard
              key={e._id}
              entry={e}
              onDelete={removeEntry}
            />
          ))}
        </div>
      )}
    </div>
  );
}
