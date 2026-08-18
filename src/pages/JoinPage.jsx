import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Upload, ArrowRight, Users, TrendingUp, Award, Wallet } from "lucide-react";

const benefits = [
  { icon: TrendingUp, title: "Up to 10% Commission", desc: "Earn commission on every plot you sell, tracked in real-time on your personal dashboard." },
  { icon: Users, title: "Build Your Team", desc: "Refer new Sampark Sathi agents and earn override commissions from their sales." },
  { icon: Award, title: "Rewards & Gifts", desc: "Achieve targets and earn exclusive gifts, travel rewards, and performance bonuses." },
  { icon: Wallet, title: "Real-time Wallet", desc: "Track every rupee earned. Request withdrawals directly from your agent portal." },
];

const steps = [
  { num: "01", title: "Apply Online", desc: "Fill out the registration form below. Our team reviews applications within 48 hours." },
  { num: "02", title: "Admin Approval", desc: "Your profile and hierarchy position are verified and assigned by our admin team." },
  { num: "03", title: "Start Selling", desc: "Log in to your portal, explore projects, add clients, and start earning." },
];

export default function JoinPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", mobile: "", email: "", address: "",
    city: "", experience: "", referredBy: "", documents: null,
    profession: "", whyJoin: "", agreeTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const field = (id, label, key, type = "text", placeholder = "", required = false, extra = {}) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#0a0f1e] mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        {...extra}
        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all"
      />
    </div>
  );

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="navy-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/project1.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e]/70 to-[#0a0f1e]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Agent Opportunity</span>
            <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
              Join as <span className="gradient-text">Sampark Sathi</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Become part of Maharashtra's most transparent real estate agent network. Earn real commissions, build your team, and grow your income.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#0a0f1e]">
              Why Become a Sampark Sathi?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#f8f5f0] rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4">
                  <b.icon size={22} className="text-[#0a0f1e]" />
                </div>
                <h3 className="font-semibold text-[#0a0f1e] mb-2">{b.title}</h3>
                <p className="text-[#475569] text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission Structure */}
      <section className="py-16 navy-gradient">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white">Commission Structure</h2>
            <p className="text-white/50 mt-2 text-sm">Transparent, real-time, server-verified earnings</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { level: "Sampark Sathi", tier: "Level 3", commission: "10%", desc: "Direct agent selling a plot", color: "border-[#c9973a]", highlight: false },
              { level: "Elite Agent", tier: "Level 2", commission: "3%", desc: "Override from your Sathi's sales", color: "border-[#f5c96a]", highlight: true },
              { level: "Founder", tier: "Level 1", commission: "2%", desc: "Override from your entire team", color: "border-white/30", highlight: false },
            ].map((c, i) => (
              <motion.div
                key={c.level}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass-card rounded-2xl p-6 border-2 text-center ${c.color} ${c.highlight ? "scale-105 shadow-[0_0_30px_rgba(245,201,106,0.2)]" : ""}`}
              >
                <p className="text-white/50 text-xs tracking-widest uppercase mb-1">{c.tier}</p>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-white mb-2">{c.level}</h3>
                <p className="gradient-text font-bold text-4xl font-['Playfair_Display'] mb-3">{c.commission}</p>
                <p className="text-white/50 text-sm">{c.desc}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-white/30 text-xs text-center mt-6">
            *Total commission pool = 15% of plot value. Rates apply to first purchase. Repeat purchase rates may differ.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#f8f5f0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#0a0f1e]">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl p-6 shadow-md relative"
              >
                <div className="text-6xl font-bold gradient-text font-['Playfair_Display'] opacity-20 absolute top-4 right-6">{s.num}</div>
                <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center text-[#0a0f1e] font-bold mb-4">{s.num}</div>
                <h3 className="font-semibold text-[#0a0f1e] mb-2">{s.title}</h3>
                <p className="text-[#475569] text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#0a0f1e] mb-2">
              Apply Now
            </h2>
            <p className="text-[#475569] text-sm">
              Applications are reviewed within 48 hours. Admin assigns your upline and level.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-[#f8f5f0] rounded-3xl"
            >
              <div className="w-24 h-24 rounded-full gold-gradient mx-auto flex items-center justify-center mb-6 animate-pulse-glow">
                <CheckCircle size={40} className="text-[#0a0f1e]" />
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-2">Application Submitted!</h3>
              <p className="text-[#475569] mb-6">Our team will review your application and contact you within 48 hours.</p>
              <p className="text-[#475569] text-sm">Already registered? <a href="/agent/login" className="text-[#c9973a] font-medium hover:underline">Login here</a></p>
            </motion.div>
          ) : (
            <form
              id="join-form"
              onSubmit={handleSubmit}
              className="bg-[#f8f5f0] rounded-3xl p-8 space-y-5 shadow-md"
            >
              <h3 className="font-semibold text-[#0a0f1e] text-lg border-b border-gray-200 pb-3">Personal Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {field("join-name", "Full Name", "name", "text", "Your full name", true)}
                {field("join-mobile", "Mobile Number", "mobile", "tel", "+91 98765 43210", true)}
              </div>
              {field("join-email", "Email Address", "email", "email", "you@email.com", true)}
              {field("join-address", "Residential Address", "address", "text", "Street, Area, City", true)}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {field("join-city", "City", "city", "text", "e.g. Nashik")}
                <div>
                  <label htmlFor="join-profession" className="block text-sm font-medium text-[#0a0f1e] mb-1.5">Current Profession</label>
                  <select
                    id="join-profession"
                    value={form.profession}
                    onChange={(e) => setForm({ ...form, profession: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all bg-white"
                  >
                    <option value="">Select profession</option>
                    <option>Real Estate Agent</option>
                    <option>Business Owner</option>
                    <option>Salaried Professional</option>
                    <option>Freelancer</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="join-experience" className="block text-sm font-medium text-[#0a0f1e] mb-1.5">Real Estate Experience</label>
                <select
                  id="join-experience"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all bg-white"
                >
                  <option value="">Select experience</option>
                  <option>No experience (fresh start)</option>
                  <option>Less than 1 year</option>
                  <option>1–3 years</option>
                  <option>3–5 years</option>
                  <option>5+ years</option>
                </select>
              </div>

              {field("join-referred", "Referred by (Agent Name or Code)", "referredBy", "text", "Optional — leave blank if none")}

              <div>
                <label htmlFor="join-why" className="block text-sm font-medium text-[#0a0f1e] mb-1.5">Why do you want to join SAMPARKBUILD?</label>
                <textarea
                  id="join-why"
                  rows={3}
                  placeholder="Tell us about your motivation..."
                  value={form.whyJoin}
                  onChange={(e) => setForm({ ...form, whyJoin: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all resize-none"
                />
              </div>

              <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-200">
                <input
                  id="join-terms"
                  type="checkbox"
                  checked={form.agreeTerms}
                  onChange={(e) => setForm({ ...form, agreeTerms: e.target.checked })}
                  required
                  className="mt-1 accent-[#c9973a]"
                />
                <label htmlFor="join-terms" className="text-sm text-[#475569] leading-relaxed">
                  I agree that Admin has the authority to assign my upline and level. I understand the commission structure and terms of the Sampark Sathi program.
                </label>
              </div>

              <button
                id="join-submit"
                type="submit"
                disabled={loading || !form.agreeTerms}
                className="w-full py-4 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:shadow-[0_0_25px_rgba(201,151,58,0.4)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting Application..." : (
                  <><ArrowRight size={16} /> Submit Application</>
                )}
              </button>

              <p className="text-[#475569] text-xs text-center">
                Already registered? <a href="/agent/login" className="text-[#c9973a] font-medium hover:underline">Login to your portal</a>
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
