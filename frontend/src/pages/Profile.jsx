import React, { useEffect, useState } from "react";
import { User, Mail, Edit3, Shield, Settings, Camera, LogOut } from "lucide-react";

export default function Profile() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("name") || "Ethereal Voyager";
    const email = localStorage.getItem("email") || "voyager@aura.com";
    setUser({ name, email });
  }, []);

  function openEditModal() {
    setEditName(user.name);
    setEditEmail(user.email);
    setIsModalOpen(true);
  }

  function saveProfile() {
    localStorage.setItem("name", editName);
    localStorage.setItem("email", editEmail);
    setUser({ name: editName, email: editEmail });
    setIsModalOpen(false);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header>
        <h2 className="text-4xl font-bold text-slate-100 flex items-center gap-3">
          <User className="text-indigo-400" size={32} />
          Your Essence
        </h2>
        <p className="text-slate-400 mt-2">Manage your presence within the Aura sanctuary.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 flex flex-col items-center text-center space-y-4">
            <div className="relative group">
              <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-[2rem] flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-indigo-500/20">
                {user.name?.charAt(0)}
              </div>
              <button className="absolute -bottom-2 -right-2 p-2 bg-slate-800 border border-white/10 rounded-xl text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={16} />
              </button>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100">{user.name}</h3>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
            <button
              onClick={openEditModal}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-slate-300 font-bold transition-all"
            >
              <Edit3 size={18} />
              Refine Profile
            </button>
          </div>

          <div className="glass p-6 space-y-4">
            <div className="flex items-center gap-3 text-slate-400">
              <Shield size={18} className="text-emerald-400" />
              <span className="text-sm">End-to-End Encrypted</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <Settings size={18} className="text-indigo-400" />
              <span className="text-sm">V2 Protocol Active</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-8 space-y-8">
            <h3 className="text-lg font-bold text-slate-300 uppercase tracking-widest">Account Blueprint</h3>

            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase">Synchronized Identity</label>
                <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl">
                  <User size={20} className="text-indigo-400" />
                  <span className="text-slate-200 font-medium">{user.name}</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase">Communcation Frequency</label>
                <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl">
                  <Mail size={20} className="text-indigo-400" />
                  <span className="text-slate-200 font-medium">{user.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 border-rose-500/10">
            <h3 className="text-lg font-bold text-rose-400 mb-4">Danger Zone</h3>
            <p className="text-sm text-slate-500 mb-6">Purging your account will permanently dissolve all reflections and visual sparks from our sanctuary.</p>
            <button className="flex items-center gap-2 px-6 py-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white border border-rose-500/20 rounded-2xl font-bold transition-all">
              <LogOut size={18} />
              Terminate Account
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass w-full max-w-sm p-8 space-y-6 animate-in zoom-in-95 duration-300">
            <h3 className="text-2xl font-bold text-slate-100">Refine Identity</h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase">New Moniker</label>
                <input
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-200 focus:outline-none focus:border-indigo-500/50"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase">New Frequency</label>
                <input
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-200 focus:outline-none focus:border-indigo-500/50"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                className="flex-1 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-bold transition-all"
                onClick={saveProfile}
              >
                Seal Changes
              </button>
              <button
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-slate-400 rounded-2xl font-bold transition-all"
                onClick={() => setIsModalOpen(false)}
              >
                Discard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
