import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { campusData } from "../constants/campuses";

export default function CampusToggle({ selected, onSelect, className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Globe className="w-4 h-4 text-navy-400" />
      <div className="flex bg-navy-100 rounded-full p-1">
        {Object.entries(campusData).map(([key, campus]) => (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
              selected === key
                ? "text-white"
                : "text-navy-600 hover:text-navy-800"
            }`}
          >
            {selected === key && (
              <motion.div
                layoutId="campus-toggle"
                className="absolute inset-0 bg-navy-900 rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">
              {campus.flag} {campus.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
