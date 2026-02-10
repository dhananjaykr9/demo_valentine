"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const days = [
  { date: 6, emoji: "✨", name: "Intro", hint: "Welcome to our special week! ❤️" },
  { date: 7, emoji: "🌹", name: "Rose Day", hint: "A flower for the rose of my life. 🌹" },
  { date: 8, emoji: "💍", name: "Propose Day", hint: "I have a very important question to ask... 💍" },
  { date: 9, emoji: "🍫", name: "Chocolate Day", hint: "Something sweet for someone sweeter. 🍫" },
  { date: 10, emoji: "🧸", name: "Teddy Day", hint: "A big warm hug is coming your way! 🧸" },
  { date: 11, emoji: "🤝", name: "Promise Day", hint: "Commitments that will last forever. 🤝" },
  { date: 12, emoji: "🤗", name: "Hug Day", hint: "Finding home in your arms. 🤗" },
  { date: 13, emoji: "💋", name: "Kiss Day", hint: "A moment sealed with love. 💋" },
  { date: 14, emoji: "❤️", name: "Valentine's Day", hint: "The grand finale of our love story! ❤️" },
];

export default function ValentineRoadmap() {
  const currentDay = new Date().getDate();
  const [selectedDay, setSelectedDay] = useState(null);
  const scrollRef = useRef(null);

  // Auto-scroll to today's item on mount
  useEffect(() => {
    if (!scrollRef.current) return;
    const todayIndex = days.findIndex((d) => d.date === currentDay);
    if (todayIndex < 0) return;
    const el = scrollRef.current.children[todayIndex];
    if (el) {
      // Slight delay so the DOM is settled
      setTimeout(() => {
        el.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      }, 300);
    }
  }, [currentDay]);

  return (
    <>
      {/* ── BOTTOM BAR (Mobile) / LEFT SIDEBAR (Desktop) ── */}
      <div
        ref={scrollRef}
        className="fixed z-[150]
          bottom-0 left-0 right-0 pb-[env(safe-area-inset-bottom,8px)]
          lg:bottom-auto lg:left-4 lg:top-1/2 lg:-translate-y-1/2 lg:right-auto
          flex flex-row lg:flex-col
          gap-1.5 sm:gap-2 lg:gap-3
          bg-white/90 backdrop-blur-lg
          px-3 py-2.5 sm:px-4 sm:py-3 lg:p-3
          rounded-t-2xl lg:rounded-full
          shadow-[0_-4px_30px_rgba(0,0,0,0.08)] lg:shadow-2xl
          border-t border-rose-100/60 lg:border lg:border-rose-100
          items-center justify-start lg:justify-center
          overflow-x-auto lg:overflow-visible
          scrollbar-hide
          snap-x snap-mandatory lg:snap-none"
      >
        {days.map((day, index) => {
          const isToday = currentDay === day.date;
          const isFuture = currentDay < day.date;

          return (
            <div
              key={index}
              className="relative flex-shrink-0 snap-center flex items-center justify-center cursor-pointer"
              onClick={() => setSelectedDay(day)}
            >
              <motion.div
                whileTap={{ scale: 0.88 }}
                className={`
                  w-10 h-10 sm:w-11 sm:h-11 lg:w-11 lg:h-11
                  flex flex-col items-center justify-center rounded-full border-2
                  transition-all flex-shrink-0 relative
                  ${isToday
                    ? "bg-rose-500 border-rose-300 shadow-lg text-white"
                    : "bg-white border-rose-100 text-rose-400"
                  }
                  ${isFuture ? "opacity-50 grayscale-[0.5]" : "opacity-100"}
                `}
              >
                {/* Day index */}
                <span className="text-[8px] sm:text-[9px] font-black leading-none mb-0.5">
                  {index}
                </span>

                {/* Emoji */}
                <span className="text-xs sm:text-sm leading-none relative">
                  {day.emoji}
                  {isFuture && (
                    <span className="absolute -top-1 -right-1.5 text-[8px] sm:text-[10px] bg-white rounded-full shadow-sm">
                      🔒
                    </span>
                  )}
                </span>
              </motion.div>

              {/* Today glow */}
              {isToday && (
                <motion.div
                  layoutId="activeGlow"
                  className="absolute inset-0 rounded-full bg-rose-400 blur-md -z-10 pointer-events-none"
                  animate={{ opacity: [0.25, 0.5, 0.25] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* ── PREVIEW MODAL ── */}
      <AnimatePresence>
        {selectedDay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setSelectedDay(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 25, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 25, opacity: 0 }}
              transition={{ type: "spring", damping: 22, stiffness: 250 }}
              className="bg-white p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl max-w-xs w-full text-center border-b-[8px] border-rose-500 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Day badge — inside card to prevent clipping */}
              <div className="flex justify-center mb-4">
                <span className="bg-rose-500 text-white text-[10px] sm:text-xs font-bold px-4 py-1 rounded-full">
                  Day {days.findIndex((d) => d.date === selectedDay.date)}
                </span>
              </div>

              {/* Emoji circle */}
              <div className="text-4xl sm:text-5xl mb-4 bg-rose-50 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center rounded-full mx-auto shadow-inner relative">
                {selectedDay.emoji}
                {currentDay < selectedDay.date && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/40 rounded-full backdrop-blur-[1px]">
                    <span className="text-2xl sm:text-3xl drop-shadow-md">🔒</span>
                  </div>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-800">
                {selectedDay.name}
              </h3>

              <p className="text-rose-500 text-xs sm:text-sm font-semibold mt-1 mb-4 sm:mb-5">
                {currentDay < selectedDay.date
                  ? `Unlocks February ${selectedDay.date}`
                  : "Story Unlocked! ✨"}
              </p>

              <div className="p-4 sm:p-5 bg-rose-50/50 rounded-xl sm:rounded-2xl border-2 border-dashed border-rose-200 text-rose-800 italic text-xs sm:text-sm leading-relaxed">
                {currentDay < selectedDay.date
                  ? "Patience is a virtue... something beautiful is coming."
                  : `"${selectedDay.hint}"`}
              </div>

              <button
                onClick={() => setSelectedDay(null)}
                className="mt-6 sm:mt-8 w-full py-3.5 sm:py-4 bg-rose-500 text-white rounded-xl sm:rounded-2xl font-bold shadow-[0_10px_20px_rgba(244,63,94,0.3)] active:scale-95 transition-transform text-sm sm:text-base"
              >
                {currentDay < selectedDay.date ? "Wait for it... 💖" : "Sweet! ❤️"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}