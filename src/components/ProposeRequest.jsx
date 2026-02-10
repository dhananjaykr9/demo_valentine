"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ProposeRequest = ({ onAccept }) => {
  const [showHearts, setShowHearts] = useState(false);
  const [isHoveringYes, setIsHoveringYes] = useState(false);

  const handleAccept = () => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate([100, 50, 100, 50, 200]);
    }
    onAccept();
  };

  return (
    /* FIX: We use 'absolute' instead of 'fixed' to allow the natural document height to expand.
       Added 'touch-pan-y' to ensure Chrome Mobile registers the swipe gesture.
    */
    <div className="absolute inset-0 w-full min-h-[100dvh] overflow-y-auto overflow-x-hidden bg-transparent z-[100] touch-pan-y selection:bg-amber-500/30">
      <div className="flex flex-col items-center justify-start min-h-[100dvh] w-full px-4 py-16 sm:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          /* my-auto ensures it centers vertically if there is space, but allows scrolling if not */
          className="bg-slate-900/90 backdrop-blur-2xl p-8 sm:p-12 rounded-[3.5rem] shadow-[0_0_80px_rgba(251,191,36,0.15)] border border-amber-500/20 max-w-md w-full text-center relative z-10 my-auto"
        >
          {/* PROPOSE DAY MASCOT */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-44 h-44 sm:w-56 sm:h-56 mx-auto mb-6 flex items-center justify-center relative"
          >
            <div className="absolute inset-0 bg-amber-500/20 blur-[60px] rounded-full" />
            <img
              src="/download.gif"
              className="w-full h-full pointer-events-none object-contain relative z-10"
              alt="Propose Mascot"
              onError={(e) => {
                e.target.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbXN6ZzF6eXN3ZzF6eXN3ZzF6eXN3ZzF6eXN3ZzF6eXN3ZzF6eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/L4lvBps6shvSu8Xv6S/giphy.gif";
              }}
            />
          </motion.div>

          <motion.span 
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            className="text-amber-400 text-[10px] uppercase font-black mb-6 block"
          >
            A Promise for Eternity
          </motion.span>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-6 leading-tight">
            Vaishnavi, will you spend <span className="text-amber-400">forever</span> with me?
          </h1>

          <p className="text-slate-400 text-sm sm:text-base mb-12 italic leading-relaxed px-4">
            "I don't need the stars if I have you. You are my home, my love, and my entire future."
          </p>

          <div className="flex flex-col gap-6 relative">
            <motion.button
              onMouseEnter={() => {
                setShowHearts(true);
                setIsHoveringYes(true);
              }}
              onMouseLeave={() => {
                setShowHearts(false);
                setIsHoveringYes(false);
              }}
              onClick={handleAccept}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="z-50 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-slate-950 font-black py-5 rounded-full relative overflow-hidden group transition-all"
            >
              <span className="relative z-10 text-lg uppercase tracking-widest px-10">Yes, Forever 💍</span>
              <motion.div 
                animate={{ x: isHoveringYes ? "150%" : "-150%" }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
              />
            </motion.button>

            <button
              onClick={() => alert("My heart only has room for a 'Yes' today... ❤️")}
              className="text-slate-500 font-medium text-sm hover:text-amber-200/50 transition-colors py-2"
            >
              I need a little more time...
            </button>

            {/* Golden Heart/Star Explosion */}
            <AnimatePresence>
              {showHearts &&
                Array.from({ length: 15 }).map((_, i) => {
                  const angle = (i / 15) * 2 * Math.PI;
                  const x = Math.cos(angle) * 140;
                  const y = Math.sin(angle) * 140;

                  return (
                    <motion.span
                      key={i}
                      initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                      animate={{ opacity: 0, scale: 1.5, x, y }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="absolute left-1/2 top-[20%] text-amber-400 pointer-events-none text-2xl"
                    >
                      ✨
                    </motion.span>
                  );
                })}
            </AnimatePresence>
          </div>

          <div className="mt-16 flex flex-col items-center opacity-20">
            <div className="w-10 h-[1px] bg-amber-500 mb-4" />
            <span className="text-[9px] text-amber-200 tracking-[0.5em] uppercase font-light">Kshanika Digital</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProposeRequest;