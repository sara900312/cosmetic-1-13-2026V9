import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export const SkinProblemSelector = ({
  problems = [],
  selected = null,
  onSelect = () => {},
  isLoading = false,
}) => {
  const [hoveredId, setHoveredId] = useState(null);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="aspect-square rounded-2xl bg-gray-200 animate-pulse" />
        ))}
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-4xl mb-4">🔍</div>
        <p className="text-gray-600">لم يتم العثور على مشاكل بشرة</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {problems.map((problem, index) => {
        const isSelected = selected === (problem.name || problem.id);
        const hasImage = problem.morning_image_url || problem.evening_image_url;

        return (
          <motion.button
            key={problem.id}
            onClick={() => onSelect(problem.name || problem.id)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onMouseEnter={() => setHoveredId(problem.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={`relative w-full aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer group ${
              isSelected
                ? "border-pink-500 shadow-lg shadow-pink-200"
                : "border-gray-200 hover:border-pink-300"
            }`}
          >
            {/* Background image */}
            {hasImage && (
              <>
                <img
                  src={problem.morning_image_url || problem.evening_image_url}
                  alt={problem.name_ar || problem.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </>
            )}

            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-between p-4">
              {/* Top section - card image icon only */}
              {problem.card_image_url && (
                <motion.img
                  src={problem.card_image_url}
                  alt={problem.name_ar || problem.name}
                  className="w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-lg"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              )}

              {/* Bottom section - text content */}
              <div className="text-center w-full">
                <p className="font-semibold text-white text-sm md:text-base drop-shadow-lg">
                  {problem.name_ar || problem.name}
                </p>
                {problem.name_en && (
                  <p className="text-xs text-gray-100 mt-1 drop-shadow-md">
                    {problem.name_en}
                  </p>
                )}
              </div>
            </div>

            {/* Morning/Evening indicators */}
            <AnimatePresence>
              {hoveredId === problem.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute top-2 right-2 flex gap-1"
                >
                  {problem.morning_image_url && (
                    <div
                      title="صورة الصباح"
                      className="bg-yellow-400 text-white rounded-full p-1.5 shadow-lg"
                    >
                      <Sun size={16} />
                    </div>
                  )}
                  {problem.evening_image_url && (
                    <div
                      title="صورة المساء"
                      className="bg-indigo-600 text-white rounded-full p-1.5 shadow-lg"
                    >
                      <Moon size={16} />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Selection checkmark */}
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-3 left-3 w-6 h-6 bg-pink-600 rounded-full flex items-center justify-center shadow-lg"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
};
