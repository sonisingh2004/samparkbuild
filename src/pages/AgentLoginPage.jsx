import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Lock, Phone, ArrowRight, Shield } from "lucide-react";

export default function AgentLoginPage() {
  const [form, setForm] = useState({ mobile: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // Simulate auth
    setTimeout(() => {
      setLoading(false);
      setError("This is a demo. Agent portal is not yet connected to the backend.");
    }, 1000);
  };

  return (
    <main className="min-h-screen navy-gradient flex items-center justify-center px-4 py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <img src="/project2.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-[#c9973a]/5 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-[#c9973a]/8 blur-3xl animate-float delay-300" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Link to="/" className="inline-flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center shadow-2xl animate-pulse-glow">
              <span className="text-[#0a0f1e] font-bold text-3xl font-['Playfair_Display']">S</span>
            </div>
            <span className="text-white font-bold text-xl font-['Playfair_Display']">
              SAMPARK<span className="gradient-text">BUILD</span>
            </span>
            <span className="text-white/40 text-xs tracking-widest uppercase">Agent Portal</span>
          </Link>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-8 border border-white/10"
        >
          <div className="text-center mb-8">
            <h1 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-1">
              Welcome Back
            </h1>
            <p className="text-white/50 text-sm">Login to your Sampark Sathi portal</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-5 px-4 py-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          <form id="agent-login-form" onSubmit={handleSubmit} className="space-y-5">
            {/* Mobile */}
            <div>
              <label htmlFor="login-mobile" className="block text-sm font-medium text-white/70 mb-1.5">
                Mobile Number
              </label>
              <div className="relative">
                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  id="login-mobile"
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/40 focus:border-[#c9973a]/50 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="text-sm font-medium text-white/70">
                  Password
                </label>
                <a href="#" className="text-xs text-[#c9973a] hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  id="login-password"
                  type={showPwd ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-11 pr-12 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/40 focus:border-[#c9973a]/50 transition-all"
                />
                <button
                  type="button"
                  id="toggle-password"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              id="agent-login-submit"
              type="submit"
              disabled={loading}
              className="w-full py-4 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:shadow-[0_0_25px_rgba(201,151,58,0.4)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : (<>Login to Portal <ArrowRight size={16} /></>)}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center space-y-3">
            <p className="text-white/40 text-sm">
              Not an agent yet?{" "}
              <Link to="/join" className="text-[#c9973a] font-medium hover:underline">
                Join as Sampark Sathi
              </Link>
            </p>
            <div className="flex items-center justify-center gap-2 text-white/25 text-xs">
              <Shield size={12} />
              Secure login — your data is protected
            </div>
          </div>
        </motion.div>

        {/* Back to website */}
        <div className="text-center mt-6">
          <Link to="/" className="text-white/30 text-sm hover:text-white/60 transition-colors flex items-center justify-center gap-1">
            ← Back to SAMPARKBUILD website
          </Link>
        </div>
      </div>
    </main>
  );
}
