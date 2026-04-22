import React, { useState } from "react";
import { login } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, Sparkles, UserPlus, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Email validation regex (RFC-ish safe)
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Secure token storage abstraction
 */
function storeToken(token) {
  try {
    localStorage.setItem("token", token);
  } catch {
    console.error("Storage failed");
  }
}

/**
 * Reusable Input Component
 */
function InputField({
  label,
  type,
  placeholder,
  icon: Icon,
  value,
  onChange,
  autoComplete,
  autoFocus = false
}) {
  const inputClasses =
    "w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 transition-all duration-300";

  const iconClasses =
    "absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors duration-300";

  return (
    <div className="space-y-2 group">
      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] ml-1">
        {label}
      </label>

      <div className="relative">
        <Icon className={iconClasses} size={18} />

        <input
          type={type}
          value={value}
          placeholder={placeholder}
          className={inputClasses}
          onChange={onChange}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          required
        />
      </div>
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function validate() {
    if (!EMAIL_REGEX.test(form.email)) {
      return "Enter a valid email address.";
    }

    if (form.password.length < 6) {
      return "Password must be at least 6 characters.";
    }

    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await login(form);

      const token = res?.data?.token;

      if (!token) {
        throw new Error("Token missing");
      }

      storeToken(token);

      navigate("/dashboard");

    } catch (err) {

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Authentication failed. Try again.";

      setError(message);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0f111a]">

      <motion.div
        initial={{ opacity: 0, scale: .96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass w-full max-w-md p-10 space-y-8"
      >

        {/* Header */}
        <div className="text-center space-y-3">

          <div className="inline-flex p-4 bg-indigo-500/10 text-indigo-400 rounded-3xl">
            <LogIn size={30}/>
          </div>

          <h2 className="text-4xl font-black italic">
            Resonate
          </h2>

        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs">

            <ShieldAlert size={16}/>
            {error}

          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <InputField
            label="Email"
            type="email"
            placeholder="user@email.com"
            icon={Mail}
            value={form.email}
            onChange={e => updateField("email", e.target.value)}
            autoComplete="username"
            autoFocus
          />

          <InputField
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={Lock}
            value={form.password}
            onChange={e => updateField("password", e.target.value)}
            autoComplete="current-password"
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-4 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 rounded-xl font-bold"
          >

            {loading
              ? <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"/>
              : <Sparkles size={18}/>
            }

            {loading ? "Signing in..." : "Login"}

          </button>

        </form>

        {/* Signup nav */}
        <button
          onClick={() => navigate("/signup")}
          className="w-full text-xs text-slate-400 hover:text-indigo-400 flex justify-center gap-2"
        >

          <UserPlus size={16}/>
          Create account

        </button>

      </motion.div>

    </div>
  );
}