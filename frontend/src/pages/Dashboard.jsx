import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getEntries } from "../api/entries";
import { Line } from "react-chartjs-2";
import {
  BookOpen,
  BarChart3,
  Image as ImageIcon,
  User,
  Plus,
  TrendingUp,
  Calendar,
  Sparkles,
  ArrowRight
} from "lucide-react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler);

const QuickAction = ({ icon: Icon, label, description, onClick, color }) => (
  <button
    onClick={onClick}
    className="glass glass-hover p-6 flex flex-col items-start gap-4 text-left w-full group transition-all"
  >
    <div className={`p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform`}>
      <Icon size={24} />
    </div>
    <div>
      <h3 className="text-lg font-semibold text-slate-100">{label}</h3>
      <p className="text-sm text-slate-400 mt-1">{description}</p>
    </div>
  </button>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem("token");
        const res = await getEntries(token);
        setEntries(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const chartData = useMemo(() => {
    const last7 = entries.slice(-7).reverse();
    const MOOD_MAP = { "happy": 5, "content": 4, "neutral": 3, "sad": 2, "stressed": 2, "angry": 1 };

    return {
      labels: last7.map(e => new Date(e.date || e.created_at).toLocaleDateString("en-IN", { weekday: 'short' })),
      datasets: [{
        label: "Mood",
        data: last7.map(e => MOOD_MAP[e.mood?.toLowerCase()] || 3),
        borderColor: "#818cf8",
        backgroundColor: "rgba(129, 140, 248, 0.1)",
        borderWidth: 3,
        pointRadius: 4,
        tension: 0.4,
        fill: true
      }]
    };
  }, [entries]);

  const latestEntry = entries[0]; // Assuming entries are sorted desc

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header className="flex justify-between items-end">
        <div>
          <p className="text-indigo-400 font-medium mb-2 tracking-wide uppercase text-xs">Aura Presence</p>
          <h2 className="text-4xl font-bold text-slate-100 tracking-tight">Your Mind's Sanctuary</h2>
        </div>
        <button
          onClick={() => navigate("/editor")}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20 group"
        >
          <Plus size={20} />
          Append Entry
          <ArrowRight className="ml-1 opacity-50 group-hover:translate-x-1 transition-transform" size={16} />
        </button>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickAction icon={BookOpen} label="Journal" description="Reflect on your day" onClick={() => navigate("/journal")} />
        <QuickAction icon={BarChart3} label="Analytics" description="Mood trends & insights" onClick={() => navigate("/analytics")} />
        <QuickAction icon={ImageIcon} label="Mood Board" description="Visual inspiration" onClick={() => navigate("/moodboard")} />
        <QuickAction icon={User} label="Profile" description="Personal settings" onClick={() => navigate("/profile")} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass p-8 min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="text-indigo-400" size={20} />
              Mood Pulse
            </h3>
            <span className="text-xs text-slate-500 font-medium">Last 7 Reflection Cycles</span>
          </div>

          <div className="flex-1 min-h-[250px] relative">
            {entries.length > 0 ? (
              <Line
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    y: { display: false, min: 0, max: 6 },
                    x: { grid: { display: false }, ticks: { color: "#475569" } }
                  }
                }}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-slate-600 border-2 border-dashed border-white/5 rounded-3xl">
                Begin journaling to visualize your pulse
              </div>
            )}
          </div>
        </div>

        <div className="glass p-8 space-y-6 flex flex-col">
          <h3 className="text-xl font-bold flex items-center gap-2 text-gradient">
            <Calendar size={20} />
            Daily Insight
          </h3>

          <div className="flex-1 space-y-6">
            <div className="space-y-4">
              <blockquote className="text-slate-300 italic leading-relaxed text-lg border-l-2 border-indigo-500/30 pl-4">
                {latestEntry ? `"${latestEntry.content.substring(0, 100)}..."` : '"The soul becomes dyed with the color of its thoughts."'}
              </blockquote>
              <p className="text-sm text-slate-500">— {latestEntry ? "Your recent reflection" : "Marcus Aurelius"}</p>
            </div>

            <div className="pt-6 border-t border-white/5 space-y-4">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Resonance</p>
              <div className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${latestEntry?.mood ? "bg-indigo-500/5 border-indigo-500/20" : "bg-white/5 border-white/5 opacity-50"
                }`}>
                <div className={`w-2 h-2 rounded-full animate-pulse ${latestEntry?.mood ? "bg-indigo-400" : "bg-slate-600"}`} />
                <span className={`${latestEntry?.mood ? "text-indigo-300" : "text-slate-500"} font-bold text-sm uppercase tracking-tight`}>
                  {latestEntry?.mood || "Awaiting Reflection"}
                </span>
                <Sparkles className="ml-auto text-indigo-400/20" size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
