import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, MapPin, ArrowRight } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const categories = ["All", "Hill Township", "Township", "Agricultural Township"];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = projects.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="navy-gradient pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/hero.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e]/60 to-[#0a0f1e]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[#c9973a] text-sm font-semibold tracking-widest uppercase">Our Portfolio</span>
            <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
              Explore Our <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-white/60 max-w-xl mx-auto">
              RERA approved, legally clear, and premium residential plots across Maharashtra. Find your perfect investment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white sticky top-20 z-40 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                id="project-search"
                type="text"
                placeholder="Search by name or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9973a]/30 focus:border-[#c9973a] transition-all"
              />
            </div>

            {/* Category filters */}
            <div className="flex items-center gap-2 overflow-x-auto">
              <SlidersHorizontal size={15} className="text-gray-400 shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  id={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeCategory === cat
                      ? "gold-gradient text-[#0a0f1e] shadow-md"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-[#f8f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-6xl mb-4">🏗️</p>
              <h3 className="text-xl font-semibold text-[#0a0f1e] mb-2">No projects found</h3>
              <p className="text-[#475569]">Try a different search term or category.</p>
            </div>
          ) : (
            <>
              <p className="text-[#475569] text-sm mb-8">
                Showing <span className="font-semibold text-[#0a0f1e]">{filtered.length}</span> project{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <MapPin size={36} className="text-[#c9973a] mx-auto mb-4" />
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#0a0f1e] mb-3">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-[#475569] mb-6">
              Our team is here to help you find the perfect plot. Get in touch for personalized recommendations.
            </p>
            <Link
              to="/contact"
              id="projects-enquiry-cta"
              className="inline-flex items-center gap-2 px-8 py-3 gold-gradient text-[#0a0f1e] font-bold rounded-xl hover:scale-105 transition-all duration-300"
            >
              Enquire Now <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
