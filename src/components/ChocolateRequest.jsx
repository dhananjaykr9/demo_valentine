"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ChocolateRequest = ({ onAccept }) => {
  const [noButtonScale, setNoButtonScale] = useState(1);
  const [noButtonOpacity, setNoButtonOpacity] = useState(1);
  const [isMelting, setIsMelting] = useState(false);
  const [noText, setNoText] = useState("Too much sugar...");

  const handleNoHover = () => {
    setIsMelting(true);
    const nextScale = Math.max(noButtonScale - 0.15, 0.2);
    setNoButtonScale(nextScale);
    setNoButtonOpacity(Math.max(noButtonOpacity - 0.15, 0.1));

    if (nextScale < 0.8 && nextScale > 0.5) setNoText("Getting sticky...");
    if (nextScale <= 0.5 && nextScale > 0.3) setNoText("I'm melting! 🫠");
    if (nextScale <= 0.3) setNoText("Oops... gone!");
  };

  return (
    /* FORCE FIX 1: Use 'fixed inset-0' to occupy the whole screen.
       FORCE FIX 2: Use 'overflow-y-scroll' to force the browser to enable the scroll bar.
       FORCE FIX 3: Added 'touch-pan-y' to ensure mobile touch scrolling is prioritized.
    */
    <div 
      className="fixed inset-0 w-full h-full overflow-y-scroll overflow-x-hidden bg-transparent font-sans pt-12 pb-24 touch-pan-y flex flex-col items-center"
      style={{ WebkitOverflowScrolling: 'touch' }} 
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        /* Added flex-none to ensure the card doesn't shrink to fit the screen */
        className="bg-[#FFFDF5] p-8 sm:p-12 rounded-[4rem] shadow-[0_25px_60px_rgba(62,39,35,0.25)] border-x-2 border-t-2 border-[#F5E6CC] max-w-sm w-[90%] text-center relative z-10 flex-none mb-10"
      >
        {/* DRIPPING CHOCOLATE DECORATION */}
        <div className="absolute -top-1 left-10 right-10 flex justify-between pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: [10, 25, 15] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
              className="w-4 bg-[#3E2723] rounded-b-full shadow-sm"
            />
          ))}
        </div>

        {/* MASCOT AREA */}
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 2, -2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-40 h-40 mx-auto mb-6 flex items-center justify-center relative"
        >
          <div classNgifame="absolute inset-0 bg-[#A1887F]/10 blur-3xl rounded-full" />
          <img
            src="/200w2.gif"
            className="w-full h-full pointer-events-none object-contain relative z-10"
            alt="Chocolate Mascot"
          />
        </motion.div>

        <motion.span className="text-[#A1887F] text-[10px] uppercase tracking-[0.5em] font-black mb-3 block">
          Day 3 • Sweet Reveal
        </motion.span>

        <h1 className="text-2xl font-serif font-bold text-[#3E2723] mb-4 leading-tight">
          Vaishnavi, will you be my <span className="text-[#8D6E63] underline decoration-wavy decoration-[#D7CCC8]">Sweetness</span> forever? 🍫
        </h1>

        <p className="text-[#5D4037]/80 text-sm mb-10 italic leading-relaxed px-2">
          "You are the extra caramel in my life—making everything perfectly sweet."
        </p>

        <div className="flex flex-col gap-5 relative items-center">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onAccept}
            className="z-50 bg-[#3E2723] text-[#FDF5E6] font-black py-5 px-12 rounded-2xl shadow-[0_12px_0px_#261511,0_20px_40px_rgba(62,39,35,0.3)] active:shadow-none active:translate-y-[8px] transition-all w-full relative overflow-hidden group border-t border-white/10"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-1/4 h-1/3 border border-white" />
              ))}
            </div>
            <span className="relative z-10 text-lg uppercase tracking-widest flex items-center justify-center gap-2">
              Yes, Stay Sweet! 🍫
            </span>
          </motion.button>

          <motion.button
            onMouseEnter={handleNoHover}
            animate={{ 
              scale: noButtonScale, 
              opacity: noButtonOpacity,
              y: isMelting ? 10 : 0
            }}
            className="text-[#8D6E63] font-bold text-xs py-3 px-8 border-2 border-[#D7CCC8]/30 rounded-full"
          >
            {noText}
          </motion.button>
        </div>

        {/* BRANDING FOOTER */}
        <div className="mt-14 pt-2 border-t border-[#F5E6CC] flex flex-col items-center">
        {/* Removed 'invert' so your light logo stays light. 
            Added a subtle dark background to the circle so your light logo is visible against the white card.
        */}
        <div className="bg-[#3E2723] p-0 rounded-full mb-0 shadow-md">
            <img 
            src="/logo-k.png" 
            alt="Kshanika Digital Logo" 
            className="w-9 h-9 object-contain" 
            />
        </div>
        <span className="text-[9px] text-[#3E2723]/40 tracking-[0.4em] uppercase font-bold">
            Kshanika Digital
        </span>
        </div>
      </motion.div>
      
      {/* Spacer to guarantee scrolling room */}
      <div className="h-24 w-full flex-shrink-0" />
    </div>
  );
};

export default ChocolateRequest;