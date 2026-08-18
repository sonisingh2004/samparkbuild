import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight, ChevronDown, Shield, Star, TrendingUp,
  Award, Phone, CheckCircle, MapPin, Users, Home
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import { siteData } from "../data/site";

// Animated counter
function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  const numericValue = parseInt(value.replace(/\D/g, "")) || 0;

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = numericValue;
    if (start === end) return;
    const totalDuration = 1800;
    const stepTime = Math.max(Math.floor(totalDuration / end), 10);
    const timer = setInterval(() => {
      start += Math.ceil(end / 80);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [isInView, numericValue]);

  return (
    <span ref={ref}>
      {isInView ? count : 0}
      {value.replace(/\d/g, "")}
    </span>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/hero.jpg"
            alt="SAMPARKBUILD — Premium Residential Plots"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#030712]/90 via-[#0a0f1e]/80 to-[#030712]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60" />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-[#c9973a]/5 blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full bg-[#c9973a]/8 blur-3xl animate-float delay-300" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-[#f5c96a] text-sm font-medium mb-6"
          >
            <Star size={14} className="fill-[#f5c96a]" />
            Maharashtra's Most Trusted Real Estate Developer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-['Playfair_Display'] text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Build Your{" "}
            <span className="gradient-text">Legacy</span>{" "}
            <br className="hidden sm:block" />
            on Trusted Land
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/65 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Premium developed residential plots across Maharashtra. RERA approved, clear titles, transparent pricing — and a rewarding opportunity for our Sampark Sathi agents.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/projects"
              id="hero-explore-cta"
              className="flex items-center gap-2 px-8 py-4 gold-gradient text-[#0a0f1e] font-bold rounded-xl text-base hover:shadow-[0_0_40px_rgba(201,151,58,0.5)] hover:scale-105 transition-all duration-300 group animate-pulse-glow"
            >
              Explore Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              id="hero-contact-cta"
              className="flex items-center gap-2 px-8 py-4 glass-card text-white font-semibold rounded-xl text-base hover:bg-white/10 transition-all duration-300"
            >
              <Phone size={16} />
              Request a Callback
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-12"
          >
            {["RERA Approved", "NA Clear Title", "Bank Loans Available", "7+ Years Trusted"].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-white/50 text-sm">
                <CheckCircle size={14} className="text-[#c9973a]" />
                {badge}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.a
          href="#projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 hover:text-white/60 transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </motion.a>
      </section>

      {/* ── STATS ── */}
      <section className="navy-gradient py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {siteData.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold gradient-text font-['Playfair_Display'] mb-1">
                  <AnimatedCounter value={stat.value} />
                </p>
                <p className="text-white/50 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-24 bg-[#f8f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Our Portfolio</span>
            <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-[#0a0f1e] mt-2 mb-4">
              Active Projects
            </h2>
            <div className="section-divider mx-auto mb-4" />
            <p className="text-[#475569] max-w-2xl mx-auto">
              Discover our premium residential plot projects across Maharashtra — each one RERA approved with clear titles and transparent pricing.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/projects"
              id="homepage-all-projects-cta"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#0a0f1e] text-[#0a0f1e] font-semibold rounded-xl hover:bg-[#0a0f1e] hover:text-white transition-all duration-300 group"
            >
              View All Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── REPURCHASE COUPON ── */}
      <section className="py-20 navy-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-[#c9973a]/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#c9973a]/8 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto border border-[#c9973a]/20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full gold-gradient mb-6 animate-float">
              <Award size={36} className="text-[#0a0f1e]" />
            </div>
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Exclusive Benefit</span>
            <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
              10% Repurchase{" "}
              <span className="gradient-text">Benefit</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-4">
              {siteData.repurchaseCoupon.description}
            </p>
            <p className="text-white/30 text-xs mb-8">{siteData.repurchaseCoupon.terms}</p>
            <Link
              to="/contact"
              id="repurchase-learn-more-cta"
              className="inline-flex items-center gap-2 px-8 py-4 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:shadow-[0_0_40px_rgba(201,151,58,0.4)] hover:scale-105 transition-all duration-300"
            >
              Learn More <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY SAMPARKBUILD ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Why Choose Us</span>
              <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-[#0a0f1e] mt-2 mb-4">
                Trusted by 1,200+{" "}
                <span className="gradient-text">Families</span>
              </h2>
              <div className="section-divider mb-6" />
              <p className="text-[#475569] leading-relaxed mb-8">
                Since 2018, SAMPARKBUILD has been synonymous with trust, transparency, and premium land development. We don't just sell plots — we build futures.
              </p>
              <div className="space-y-5">
                {[
                  { icon: Shield, title: "100% Clear Titles", desc: "NA approved, RERA registered, legally vetted — zero disputes." },
                  { icon: TrendingUp, title: "Strong ROI History", desc: "Our plots have appreciated 40–80% in 3–5 years across projects." },
                  { icon: Star, title: "Premium Infrastructure", desc: "Paved roads, street lighting, landscaping, and modern amenities." },
                  { icon: Users, title: "Transparent Agent Network", desc: "Our Sampark Sathi agents earn real, trackable commissions." },
                ].map(({ icon: Icon, title, desc }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-[#0a0f1e]" />
                    </div>
                    <div>
                      <h4 className="text-[#0a0f1e] font-semibold mb-1">{title}</h4>
                      <p className="text-[#475569] text-sm">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/project2.jpg"
                  alt="SAMPARKBUILD Premium Project"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-card rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
                        <Home size={22} className="text-[#0a0f1e]" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-lg font-['Playfair_Display']">500+ Plots Sold</p>
                        <p className="text-white/60 text-sm flex items-center gap-1">
                          <MapPin size={12} /> Across Maharashtra
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating card */}
              <div className="absolute -top-6 -right-6 glass-card-light rounded-2xl p-4 shadow-xl border border-[#c9973a]/20 animate-float">
                <p className="text-[#0a0f1e] font-bold text-2xl font-['Playfair_Display'] gradient-text">7+</p>
                <p className="text-[#475569] text-xs font-medium">Years of Trust</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SAMPARK SATHI CTA ── */}
      <section className="py-20 bg-[#f8f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0a0f1e] rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0">
              <img src="/project3.jpg" alt="" className="w-full h-full object-cover opacity-20" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e] via-[#0a0f1e]/95 to-[#0a0f1e]/80" />
            </div>
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-10 md:p-16 items-center">
              <div>
                <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Agent Opportunity</span>
                <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
                  Become a{" "}
                  <span className="gradient-text">Sampark Sathi</span>
                </h2>
                <p className="text-white/60 leading-relaxed mb-6">
                  Join our growing network of Sampark Sathi agents. Earn transparent commissions, track your earnings in real-time, and build a passive income through team referrals.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { value: "10%", label: "Base Commission" },
                    { value: "3-Level", label: "Earning Structure" },
                    { value: "Real-time", label: "Wallet Tracking" },
                    { value: "Gift Rewards", label: "Performance Bonus" },
                  ].map((item) => (
                    <div key={item.label} className="glass-card rounded-xl p-4">
                      <p className="gradient-text font-bold text-xl font-['Playfair_Display']">{item.value}</p>
                      <p className="text-white/50 text-xs mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Link
                    to="/join"
                    id="homepage-join-cta"
                    className="flex items-center gap-2 px-6 py-3 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:scale-105 hover:shadow-[0_0_30px_rgba(201,151,58,0.4)] transition-all duration-300"
                  >
                    Join as Sampark Sathi <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/agent/login"
                    id="homepage-agent-login"
                    className="flex items-center gap-2 px-6 py-3 glass-card text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
                  >
                    Agent Login
                  </Link>
                </div>
              </div>
              <div className="hidden lg:flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full gold-gradient mx-auto flex items-center justify-center shadow-2xl animate-pulse-glow mb-4">
                    <Users size={56} className="text-[#0a0f1e]" />
                  </div>
                  <p className="text-white/60 text-sm">Join 300+ active agents</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
