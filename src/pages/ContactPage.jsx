import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle, MessageSquare } from "lucide-react";
import { siteData } from "../data/site";
import { projects } from "../data/projects";

const inquiryStatuses = ["New", "Contacted", "Follow-up", "Interested", "Booking", "Converted", "Not Interested", "Closed"];

export default function ContactPage() {
  const { company } = siteData;
  const [form, setForm] = useState({
    name: "", mobile: "", email: "", project: "", message: "", contactMethod: "phone",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="navy-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/project3.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e]/70 to-[#0a0f1e]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
            <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-white/60 max-w-xl mx-auto">
              Have a question about a project, pricing, or our agent program? We're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#f8f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-2">Let's Talk</h2>
                <p className="text-[#475569] text-sm leading-relaxed">
                  Our team typically responds within 2–4 business hours. For urgent queries, please call or WhatsApp directly.
                </p>
              </div>

              {[
                { icon: Phone, label: "Call Us", value: company.phone, href: `tel:${company.phone}`, id: "contact-phone-link" },
                { icon: Mail, label: "Email Us", value: company.email, href: `mailto:${company.email}`, id: "contact-email-link" },
                { icon: MapPin, label: "Visit Us", value: company.address, href: "#", id: "contact-address" },
                { icon: Clock, label: "Office Hours", value: "Mon–Sat: 9:00 AM – 7:00 PM", href: null, id: "contact-hours" },
              ].map(({ icon: Icon, label, value, href, id }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-4 bg-white rounded-2xl p-5 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-[#0a0f1e]" />
                  </div>
                  <div>
                    <p className="text-[#475569] text-xs font-medium mb-0.5">{label}</p>
                    {href && href !== "#" ? (
                      <a id={id} href={href} className="text-[#0a0f1e] font-semibold text-sm hover:text-[#c9973a] transition-colors">{value}</a>
                    ) : (
                      <p id={id} className="text-[#0a0f1e] font-semibold text-sm">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp"
                className="flex items-center gap-3 bg-green-500 text-white rounded-2xl p-5 shadow-sm hover:bg-green-600 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="font-bold">Chat on WhatsApp</p>
                  <p className="text-white/80 text-sm">Fastest response guaranteed</p>
                </div>
              </a>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-md"
            >
              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-full gold-gradient mx-auto flex items-center justify-center mb-5 animate-pulse-glow">
                    <CheckCircle size={36} className="text-[#0a0f1e]" />
                  </div>
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-2">Thank You!</h3>
                  <p className="text-[#475569]">Your enquiry has been submitted. Our team will reach out within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-2">Send an Enquiry</h2>
                  <p className="text-[#475569] text-sm mb-6">No account required. Fill the form and we'll get back to you.</p>

                  <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {[
                        { id: "ct-name", label: "Full Name *", type: "text", key: "name", placeholder: "Your full name" },
                        { id: "ct-mobile", label: "Mobile Number *", type: "tel", key: "mobile", placeholder: "+91 98765 43210" },
                      ].map((f) => (
                        <div key={f.key}>
                          <label htmlFor={f.id} className="block text-sm font-medium text-[#0a0f1e] mb-1.5">{f.label}</label>
                          <input
                            id={f.id}
                            type={f.type}
                            placeholder={f.placeholder}
                            required
                            value={form[f.key]}
                            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all"
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label htmlFor="ct-email" className="block text-sm font-medium text-[#0a0f1e] mb-1.5">Email Address</label>
                      <input
                        id="ct-email"
                        type="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="ct-project" className="block text-sm font-medium text-[#0a0f1e] mb-1.5">Interested Project</label>
                      <select
                        id="ct-project"
                        value={form.project}
                        onChange={(e) => setForm({ ...form, project: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all bg-white"
                      >
                        <option value="">Select a project (optional)</option>
                        {projects.map((p) => (
                          <option key={p.id} value={p.name}>{p.name} — {p.location}</option>
                        ))}
                        <option value="general">General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-[#0a0f1e] mb-2">Preferred Contact Method</p>
                      <div className="flex gap-3">
                        {["phone", "email", "whatsapp"].map((m) => (
                          <button
                            key={m}
                            type="button"
                            id={`contact-method-${m}`}
                            onClick={() => setForm({ ...form, contactMethod: m })}
                            className={`flex-1 py-2.5 rounded-xl text-sm font-medium capitalize border-2 transition-all ${
                              form.contactMethod === m
                                ? "border-[#c9973a] bg-[#c9973a]/10 text-[#c9973a]"
                                : "border-gray-200 text-gray-500 hover:border-gray-300"
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ct-message" className="block text-sm font-medium text-[#0a0f1e] mb-1.5">Message</label>
                      <textarea
                        id="ct-message"
                        rows={4}
                        placeholder="Tell us what you're looking for, your budget, preferred location, etc."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all resize-none"
                      />
                    </div>

                    <button
                      id="contact-submit"
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:shadow-[0_0_25px_rgba(201,151,58,0.4)] hover:scale-[1.01] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? "Sending..." : "Send Enquiry"}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
