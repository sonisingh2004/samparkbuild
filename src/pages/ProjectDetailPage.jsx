import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Home, TrendingUp, CheckCircle, ArrowRight,
  ChevronLeft, ChevronRight, X, Phone, Mail, Star
} from "lucide-react";
import { getProjectById } from "../data/projects";
import { siteData } from "../data/site";

function ImageGallery({ images, name }) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden h-[400px] md:h-[500px] bg-gray-100 shadow-xl">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`${name} - image ${current + 1}`}
            className="w-full h-full object-cover cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setLightbox(true)}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/50 to-transparent pointer-events-none" />

        {/* Nav buttons */}
        {images.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 glass-card rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 glass-card rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? "w-6 h-2 bg-[#c9973a]" : "w-2 h-2 bg-white/50"}`}
            />
          ))}
        </div>

        <div className="absolute top-4 right-4 glass-card px-3 py-1 rounded-full text-white text-xs">
          {current + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 mt-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-18 w-24 rounded-xl overflow-hidden border-2 transition-all ${i === current ? "border-[#c9973a] scale-105" : "border-transparent opacity-60 hover:opacity-100"}`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(false)}
          >
            <button className="absolute top-4 right-4 text-white/60 hover:text-white">
              <X size={28} />
            </button>
            <img
              src={images[current]}
              alt=""
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function InquiryForm({ projectName }) {
  const [form, setForm] = useState({ name: "", mobile: "", email: "", message: "", project: projectName });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 rounded-full gold-gradient mx-auto flex items-center justify-center mb-4">
          <CheckCircle size={28} className="text-[#0a0f1e]" />
        </div>
        <h3 className="text-[#0a0f1e] font-bold text-xl font-['Playfair_Display'] mb-2">Enquiry Sent!</h3>
        <p className="text-[#475569] text-sm">Our team will contact you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {[
        { id: "inq-name", label: "Full Name", type: "text", key: "name", placeholder: "Your full name" },
        { id: "inq-mobile", label: "Mobile Number", type: "tel", key: "mobile", placeholder: "+91 98765 43210" },
        { id: "inq-email", label: "Email Address", type: "email", key: "email", placeholder: "you@email.com" },
      ].map((f) => (
        <div key={f.key}>
          <label htmlFor={f.id} className="block text-sm font-medium text-[#0a0f1e] mb-1">{f.label}</label>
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
      <div>
        <label htmlFor="inq-message" className="block text-sm font-medium text-[#0a0f1e] mb-1">Message (optional)</label>
        <textarea
          id="inq-message"
          rows={3}
          placeholder="Any specific questions about the project?"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all resize-none"
        />
      </div>
      <button
        id="inq-submit"
        type="submit"
        className="w-full py-3 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:shadow-[0_0_20px_rgba(201,151,58,0.4)] hover:scale-[1.02] transition-all duration-300"
      >
        Send Enquiry
      </button>
    </form>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = getProjectById(id);

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <main className="min-h-screen bg-[#f8f5f0]">
      {/* Breadcrumb */}
      <div className="navy-gradient pt-24 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/50">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/projects" className="hover:text-white transition-colors">Projects</Link>
            <span>/</span>
            <span className="text-[#c9973a]">{project.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <ImageGallery images={project.images} name={project.name} />
            </motion.div>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full border border-green-200">{project.status}</span>
                <span className="px-3 py-1 bg-[#c9973a]/10 text-[#c9973a] text-xs font-semibold rounded-full border border-[#c9973a]/20">{project.highlight}</span>
                <span className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-semibold rounded-full border border-gray-200">{project.category}</span>
              </div>
              <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#0a0f1e] mb-2">
                {project.name}
              </h1>
              <p className="text-[#c9973a] font-medium text-base italic mb-2">{project.tagline}</p>
              <div className="flex items-center gap-2 text-[#475569]">
                <MapPin size={16} className="text-[#c9973a]" />
                <span>{project.location}</span>
              </div>
            </motion.div>

            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-4">Project Overview</h2>
              <div className="section-divider mb-4" />
              <p className="text-[#475569] leading-relaxed">{project.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {[
                  { icon: Home, label: "Total Plots", value: project.totalPlots },
                  { icon: TrendingUp, label: "Available", value: project.availablePlots },
                  { icon: MapPin, label: "Location", value: project.location.split(",")[0] },
                  { icon: Star, label: "Price Range", value: project.priceRange },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-[#f8f5f0] rounded-xl p-3 text-center">
                    <Icon size={18} className="text-[#c9973a] mx-auto mb-2" />
                    <p className="text-[#475569] text-xs mb-1">{label}</p>
                    <p className="text-[#0a0f1e] font-bold text-sm">{value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-4">Key Highlights</h2>
              <div className="section-divider mb-5" />
              <ul className="space-y-3">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-[#c9973a] shrink-0 mt-0.5" />
                    <span className="text-[#475569]">{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Amenities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-4">Amenities & Features</h2>
              <div className="section-divider mb-5" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 bg-[#f8f5f0] rounded-xl px-3 py-2.5">
                    <CheckCircle size={14} className="text-[#c9973a] shrink-0" />
                    <span className="text-[#475569] text-sm">{a}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Plot Sizes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0a0f1e] mb-4">Available Plot Sizes</h2>
              <div className="section-divider mb-5" />
              <div className="flex flex-wrap gap-3">
                {project.plotSizes.map((size) => (
                  <div key={size} className="px-5 py-3 border-2 border-[#c9973a]/30 rounded-xl text-[#0a0f1e] font-semibold text-sm hover:border-[#c9973a] hover:bg-[#c9973a]/5 transition-all cursor-default">
                    {size}
                  </div>
                ))}
              </div>
              <p className="text-[#475569] text-sm mt-4">
                Price Range: <span className="font-bold text-[#c9973a]">{project.priceRange}</span>
              </p>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <div className="bg-[#0a0f1e] rounded-2xl p-6 text-white sticky top-24">
              <p className="text-white/50 text-sm mb-1">Starting Price</p>
              <p className="font-['Playfair_Display'] text-4xl font-bold gradient-text mb-1">{project.price}</p>
              <p className="text-white/40 text-sm mb-6">{project.priceUnit}</p>

              <div className="h-px bg-white/10 mb-6" />

              <InquiryForm projectName={project.name} />

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-white/40 text-xs text-center mb-3">Or reach us directly</p>
                <div className="flex gap-3">
                  <a
                    href={`tel:${siteData.company.phone}`}
                    id="project-call-btn"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm hover:bg-white/10 transition-all"
                  >
                    <Phone size={14} /> Call
                  </a>
                  <a
                    href={`https://wa.me/${siteData.company.whatsapp}`}
                    id="project-whatsapp-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-sm hover:bg-green-500/20 transition-all"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-semibold text-[#0a0f1e] mb-3 flex items-center gap-2">
                <MapPin size={16} className="text-[#c9973a]" /> Location
              </h3>
              <p className="text-[#475569] text-sm mb-3">{project.location}</p>
              <div className="h-36 bg-gray-100 rounded-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="text-center">
                    <MapPin size={24} className="text-[#c9973a] mx-auto mb-2" />
                    <p className="text-gray-500 text-xs">{project.location}</p>
                  </div>
                </div>
              </div>
              <a
                href={project.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="project-map-link"
                className="mt-3 flex items-center justify-center gap-2 text-[#c9973a] text-sm font-medium hover:underline"
              >
                View on Google Maps <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
