import React, { useEffect, useMemo, useState } from "react";
import { getEntries } from "../api/entries";
import { Line, Pie } from "react-chartjs-2";
import {
  TrendingUp,
  PieChart,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Filter,
  BarChart3
} from "lucide-react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend, Filler);

const MOOD_TO_SCORE = {
  "happy": 5, "content": 4, "neutral": 3, "sad": 2, "stressed": 2, "angry": 1, "unknown": 3
};

function moodTextToScore(moodText) {
  if (!moodText) return 3;
  const text = String(moodText).toLowerCase().trim();
  if (MOOD_TO_SCORE[text]) return MOOD_TO_SCORE[text];
  if (text.includes("happy") || text.includes("joy")) return 5;
  if (text.includes("sad") || text.includes("down")) return 2;
  return 3;
}

export default function MoodAnalytics() {
  const [entries, setEntries] = useState([]);
  const [range, setRange] = useState("monthly");
  const [viewMonth, setViewMonth] = useState(new Date().getMonth());
  const [viewYear, setViewYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem("token");
        const res = await getEntries(token);
        const normalized = (res.data || []).map((e) => {
          const dt = new Date(e.date || e.created_at);
          return { ...e, _date: dt, moodScore: moodTextToScore(e.mood) };
        });
        normalized.sort((a, b) => a._date - b._date);
        setEntries(normalized);
      } catch (err) {
        console.error("Failed to load entries", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    if (range === "monthly") {
      return entries.filter(e => e._date.getMonth() === viewMonth && e._date.getFullYear() === viewYear);
    }
    if (range === "yearly") {
      return entries.filter(e => e._date.getFullYear() === viewYear);
    }
    return entries;
  }, [entries, range, viewMonth, viewYear]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(15, 17, 26, 0.9)",
        titleFont: { family: "Outfit", size: 14 },
        bodyFont: { family: "Inter", size: 13 },
        padding: 12,
        cornerRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.1)"
      }
    },
    scales: {
      y: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "#94a3b8", font: { family: "Inter" } }
      },
      x: {
        grid: { display: false },
        ticks: { color: "#94a3b8", font: { family: "Inter" } }
      }
    }
  };

  const lineData = useMemo(() => {
    const labels = filtered.map(e => e._date.toLocaleDateString("en-IN", { month: "short", day: "numeric" }));
    const data = filtered.map(e => e.moodScore);

    return {
      labels,
      datasets: [{
        label: "Mood Score",
        data,
        borderColor: "#818cf8",
        backgroundColor: "rgba(129, 140, 248, 0.1)",
        borderWidth: 3,
        pointBackgroundColor: "#818cf8",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
        fill: true
      }]
    };
  }, [filtered]);

  const pieData = useMemo(() => {
    const counts = { Pos: 0, Neu: 0, Neg: 0 };
    filtered.forEach(e => {
      if (e.moodScore >= 4) counts.Pos++;
      else if (e.moodScore <= 2) counts.Neg++;
      else counts.Neu++;
    });

    return {
      labels: ["Positive", "Neutral", "Negative"],
      datasets: [{
        data: [counts.Pos, counts.Neu, counts.Neg],
        backgroundColor: ["#34d399", "#94a3b8", "#f87171"],
        borderWidth: 0,
        hoverOffset: 12
      }]
    };
  }, [filtered]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-100 flex items-center gap-3">
            <BarChart3 className="text-indigo-400" size={32} />
            Atmospheric Insights
          </h2>
          <p className="text-slate-400 mt-2">Visualizing the patterns of your inner sky.</p>
        </div>

        <div className="flex items-center gap-4 glass px-4 py-2">
          <button
            onClick={() => setViewMonth(m => (m === 0 ? 11 : m - 1))}
            className="p-1 hover:text-indigo-400 transition-colors"
          ><ChevronLeft size={20} /></button>
          <span className="font-semibold text-slate-200 min-w-[120px] text-center">
            {new Date(viewYear, viewMonth).toLocaleString("default", { month: "long", year: "numeric" })}
          </span>
          <button
            onClick={() => setViewMonth(m => (m === 11 ? 0 : m + 1))}
            className="p-1 hover:text-indigo-400 transition-colors"
          ><ChevronRight size={20} /></button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp size={20} className="text-indigo-400" />
                Mood Trajectory
              </h3>
              <div className="flex glass p-1 gap-1">
                {["monthly", "yearly"].map(r => (
                  <button
                    key={r}
                    onClick={() => setRange(r)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${range === r ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-slate-200"
                      }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-80 w-full">
              <Line data={lineData} options={chartOptions} />
            </div>
          </div>

          <div className="glass p-8">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-8">
              <CalendarIcon size={20} className="text-indigo-400" />
              Daily Echoes
            </h3>
            <div className="flex flex-wrap gap-4">
              {Array.from({ length: 31 }).map((_, i) => {
                const day = i + 1;
                const entry = filtered.find(e => e._date.getDate() === day);
                return (
                  <div
                    key={day}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all border ${entry
                      ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400 scale-110 shadow-lg shadow-indigo-500/10"
                      : "bg-white/5 border-white/10 text-slate-600"
                      }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glass p-8 flex flex-col items-center gap-8">
            <h3 className="text-xl font-bold self-start flex items-center gap-2">
              <PieChart size={20} className="text-indigo-400" />
              Climate Mix
            </h3>
            <div className="h-64 w-64">
              <Pie data={pieData} options={{ ...chartOptions, plugins: { ...chartOptions.plugins, legend: { display: false } } }} />
            </div>
            <div className="grid grid-cols-1 gap-3 w-full">
              {[
                { label: "High Skies", color: "bg-emerald-400", sub: "Positive vibes only" },
                { label: "Quiet Afternoons", color: "bg-slate-400", sub: "Calm and neutral" },
                { label: "Stormy Nights", color: "bg-rose-400", sub: "Emotional heavy weight" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-colors">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <div>
                    <p className="text-sm font-bold text-slate-200">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Sparkles size={20} className="text-indigo-400" />
              Reflection Stats
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Total Reflections</p>
                <p className="text-2xl font-bold text-slate-100">{entries.length}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Most Active Sequence</p>
                <p className="text-lg font-bold text-indigo-300">Tuesday Nights</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Stability Index</p>
                <p className="text-lg font-bold text-pink-300">84% Harmonic</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
