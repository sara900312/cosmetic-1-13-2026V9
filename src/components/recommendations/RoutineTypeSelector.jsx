import React from "react";
import { motion } from "framer-motion";

const routineConfig = {
  morning: {
    emoji: "🌅",
    label: "صباحي (Morning)",
    description: "روتين صباحي للعناية اليومية",
  },
  night: {
    emoji: "🌙",
    label: "ليلي (Night)",
    description: "روتين ليلي للتغذية والترميم",
  },
  special: {
    emoji: "✨",
    label: "خاص (Special)",
    description: "منتجات علاجية متخصصة",
  },
};

export const RoutineTypeSelector = ({
  routines = [],
  selected = null,
  onSelect = () => {},
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-4 justify-center">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-24 w-40 rounded-2xl bg-gray-200 animate-pulse" />
        ))}
      </div>
    );
  }

  if (routines.length === 0) {
    return (
      <div className="text-center py-8 text-gray-600">
        لا توجد أنواع روتين متاحة لهذه المشكلة
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {routines.map((routine, index) => {
        const config = routineConfig[routine] || {
          emoji: "💊",
          label: routine,
          description: "",
        };

        return (
          <motion.button
            key={routine}
            onClick={() => onSelect(routine)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`group flex flex-col items-center gap-2 px-8 py-5 rounded-2xl border-2 transition-all min-w-[140px] ${
              selected === routine
                ? "border-pink-400 bg-gradient-to-r from-pink-400 to-rose-300 text-white shadow-lg"
                : "border-gray-200 bg-white hover:border-pink-300"
            }`}
          >
            <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
              {config.emoji}
            </span>
            <div className="text-center">
              <p className={`font-semibold ${selected === routine ? "text-white" : "text-gray-900"}`}>
                {config.label}
              </p>
              <p className={`text-xs mt-0.5 ${selected === routine ? "text-white/80" : "text-gray-600"}`}>
                {config.description}
              </p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
