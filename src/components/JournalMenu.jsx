"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const JournalMenu = ({ currentDay, setDay }) => {
  const [isOpen, setIsOpen] = useState(false);

  const days = [
    { id: "rose", label: "The Rose", day: "Day 1", icon: "🌹", color: "bg-rose-500" },
    { id: "propose", label: "Propose", day: "Day 2", icon: "💍", color: "bg-amber-500" },
    { id: "chocolate", label: "Chocolate", day: "Day 3", icon: "🍫", color: "bg-[#3e2723]" },
    { id: "teddy", label: "Teddy", day: "Day 4", icon: "🧸", color: "bg-[#ADD8E6]" },
    { id: "promise", label: "Promise", day: "Day 5", icon: "🤝", color: "bg-pink-600" },
  ];

  return (
    <>
      {/* Floating trigger button — safe positioning for all screens */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed top-[env(safe-area-inset-top,0px)] mt-24 left-4 sm:left-6 z-[170] w-11 h-11 sm:w-12 sm:h-12 bg-white/15 backdrop-blur-lg border border-white/20 rounded-full flex items-center justify-center shadow-2xl overflow-hidden"
      >
        <span className="text-lg sm:text-xl">📖</span>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full"
        />
      </motion.button>

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[300] bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900/60 border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] w-full max-w-[320px] relative text-center flex flex-col max-h-[85vh] overflow-hidden"
            >
              {/* Header — inside the card for safety */}
              <div className="px-6 pt-6 pb-4 flex-shrink-0">
                <div className="flex items-center justify-between mb-1">
                  <div />
                  <h3 className="text-amber-400 font-serif italic text-lg sm:text-xl">
                    Our Love Journal
                  </h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 text-lg leading-none"
                  >
                    ×
                  </button>
                </div>
                <div className="w-12 h-[1px] bg-amber-400/20 mx-auto mt-2" />
              </div>

              {/* Scrollable day list */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-2 scrollbar-hide">
                <div className="flex flex-col gap-2.5">
                  {days.map((d, i) => (
                    <motion.button
                      key={d.id}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setDay(d.id);
                        setIsOpen(false);
                      }}
                      className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl transition-all w-full text-left active:scale-[0.98] ${currentDay === d.id
                          ? "bg-white/10 border border-white/20 shadow-lg"
                          : "hover:bg-white/5 border border-transparent"
                        }`}
                    >
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${d.color} flex items-center justify-center shadow-lg text-lg sm:text-xl flex-shrink-0`}
                      >
                        {d.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-bold truncate">
                          {d.day}: {d.label}
                        </p>
                        <p className="text-white/40 text-[10px] uppercase tracking-wide">
                          {currentDay === d.id
                            ? "✦ Viewing Now"
                            : "Revisit Memory"}
                        </p>
                      </div>
                      {currentDay === d.id && (
                        <motion.div
                          layoutId="active-dot"
                          className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Bottom branding */}
              <div className="px-6 pt-3 pb-5 flex-shrink-0 border-t border-white/5">
                <div className="opacity-20 flex flex-col items-center">
                  <img
                    src="/logo-k.png"
                    className="w-5 h-5 mb-1.5 grayscale invert"
                    alt="Kshanika Digital"
                  />
                  <span className="text-[7px] uppercase tracking-[0.2em] text-white">
                    Archive Mode
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default JournalMenu;