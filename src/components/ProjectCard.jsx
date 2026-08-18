import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Home, TrendingUp, ArrowRight } from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  const availabilityPercent = Math.round(
    ((project.totalPlots - project.availablePlots) / project.totalPlots) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-[#c9973a]/10"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/80 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
            {project.status}
          </span>
          <span className="px-2.5 py-1 bg-[#c9973a] text-[#0a0f1e] text-xs font-bold rounded-full">
            {project.highlight}
          </span>
        </div>

        {/* Category */}
        <div className="absolute bottom-3 right-3">
          <span className="px-3 py-1 glass-card text-white text-xs rounded-full">
            {project.category}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-3 left-3">
          <p className="text-white/70 text-xs">Starting from</p>
          <p className="text-[#f5c96a] font-bold text-lg font-['Playfair_Display']">
            {project.price}
          </p>
          <p className="text-white/60 text-xs">{project.priceUnit}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-[#0a0f1e] font-bold text-lg font-['Playfair_Display'] group-hover:text-[#c9973a] transition-colors leading-tight">
              {project.name}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-[#475569] text-sm">
              <MapPin size={13} />
              <span>{project.location}</span>
            </div>
          </div>
        </div>

        <p className="text-[#475569] text-sm leading-relaxed mt-2 mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-[#f8f5f0] rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-[#c9973a] mb-1">
              <Home size={13} />
              <span className="text-xs text-[#475569] font-medium">Total Plots</span>
            </div>
            <p className="text-[#0a0f1e] font-bold text-sm">{project.totalPlots}</p>
          </div>
          <div className="bg-[#f8f5f0] rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-[#c9973a] mb-1">
              <TrendingUp size={13} />
              <span className="text-xs text-[#475569] font-medium">Available</span>
            </div>
            <p className="text-[#0a0f1e] font-bold text-sm">{project.availablePlots} plots</p>
          </div>
        </div>

        {/* Availability Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-[#475569] mb-1.5">
            <span>Sold</span>
            <span className="font-semibold text-[#c9973a]">{availabilityPercent}%</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full gold-gradient rounded-full transition-all duration-1000"
              style={{ width: `${availabilityPercent}%` }}
            />
          </div>
        </div>

        {/* CTA */}
        <Link
          to={`/projects/${project.id}`}
          id={`view-project-${project.id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#0a0f1e] text-white rounded-xl text-sm font-semibold hover:bg-[#c9973a] transition-all duration-300 group/btn"
        >
          View Project
          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
