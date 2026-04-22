import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <nav className="glass flex items-center justify-between px-8 py-4 mb-8 shadow-lg shadow-indigo-500/10 sticky top-0 z-40 backdrop-blur-xl border border-white/10">
      {/* LEFT: Logo */}
      <div className="flex items-center gap-3">
        <span className="text-2xl font-black text-gradient tracking-tight select-none">Aura Journal</span>
      </div>

      {/* CENTER: Navigation Links */}
      <div className="hidden md:flex gap-8">
        <Link to="/dashboard" className="text-slate-300 hover:text-indigo-400 font-semibold transition-colors">Dashboard</Link>
        <Link to="/journal" className="text-slate-300 hover:text-indigo-400 font-semibold transition-colors">Journal</Link>
        <Link to="/editor" className="text-slate-300 hover:text-indigo-400 font-semibold transition-colors">New Entry</Link>
        <Link to="/moodboard" className="text-slate-300 hover:text-indigo-400 font-semibold transition-colors">Mood Board</Link>
        <Link to="/profile" className="text-slate-300 hover:text-indigo-400 font-semibold transition-colors">Profile</Link>
      </div>

      {/* RIGHT: Logout */}
      <div className="flex items-center gap-2">
        <button
          className="flex items-center gap-2 px-5 py-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 rounded-2xl font-bold transition-all"
          onClick={logout}
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
}
