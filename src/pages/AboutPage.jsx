import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { siteData } from "../data/site";

export default function AboutPage() {
  const { company, values, team } = siteData;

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
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Our Story</span>
            <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
              About <span className="gradient-text">SAMPARKBUILD</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              {company.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Company Story</span>
              <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#0a0f1e] mt-2 mb-4">
                Born from a Vision of{" "}
                <span className="gradient-text">Transparent</span> Real Estate
              </h2>
              <div className="section-divider mb-6" />
              <div className="space-y-4 text-[#475569] leading-relaxed">
                <p>{company.description}</p>
                <p>
                  Founded in {company.founded}, we began with a simple belief: every Indian family deserves access to premium, legally clear land — and every hardworking agent deserves to be compensated fairly and transparently.
                </p>
                <p>
                  Today, we've sold 500+ plots, partnered with 300+ Sampark Sathi agents, and created a thriving ecosystem where buyers, agents, and the community all win.
                </p>
              </div>

              <div className="mt-8 p-6 border-l-4 border-[#c9973a] bg-[#f8f5f0] rounded-r-xl">
                <Quote size={24} className="text-[#c9973a] mb-3" />
                <p className="text-[#0a0f1e] font-medium italic leading-relaxed">
                  "We don't just sell land. We build connections — between people and their dreams, and between our agents and real financial freedom."
                </p>
                <p className="text-[#c9973a] font-semibold text-sm mt-3">— Rajesh Sampar, Founder & CEO</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/project2.jpg"
                  alt="SAMPARKBUILD Team"
                  className="w-full h-[480px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#0a0f1e] rounded-2xl p-5 shadow-xl">
                <p className="gradient-text font-bold text-3xl font-['Playfair_Display']">Since {company.founded}</p>
                <p className="text-white/60 text-sm">Building Maharashtra's Future</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 navy-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/hero.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Our Purpose</span>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold text-white mt-2">Mission & Vision</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Our Mission", text: siteData.mission, icon: "🎯" },
              { title: "Our Vision", text: siteData.vision, icon: "🔭" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card rounded-2xl p-8 border border-[#c9973a]/20"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-4">{item.title}</h3>
                <div className="section-divider mb-5" />
                <p className="text-white/60 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#f8f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Our Core Values</span>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#0a0f1e] mt-2 mb-4">What We Stand For</h2>
            <div className="section-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{v.icon}</div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#0a0f1e] mb-3">{v.title}</h3>
                <p className="text-[#475569] text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Our Leadership</span>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#0a0f1e] mt-2 mb-4">Meet the Team</h2>
            <div className="section-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center group"
              >
                <div className="w-24 h-24 rounded-full gold-gradient mx-auto mb-4 flex items-center justify-center text-[#0a0f1e] font-bold text-2xl font-['Playfair_Display'] shadow-lg group-hover:scale-105 transition-transform">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#0a0f1e]">{member.name}</h3>
                <p className="text-[#c9973a] text-sm font-medium mb-3">{member.role}</p>
                <p className="text-[#475569] text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#f8f5f0]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#0a0f1e] mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-[#475569] mb-8">
            Explore our projects or get in touch with our team today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/projects" id="about-explore-cta" className="inline-flex items-center gap-2 px-8 py-3 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:scale-105 transition-all">
              Explore Projects <ArrowRight size={16} />
            </Link>
            <Link to="/contact" id="about-contact-cta" className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#0a0f1e] text-[#0a0f1e] font-semibold rounded-xl hover:bg-[#0a0f1e] hover:text-white transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
