"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TeddyRequest = ({ onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noText, setNoText] = useState("No hugs today...");
  const [isHovered, setIsHovered] = useState(false);

  const handleNo = () => {
    // Playful jumping logic
    const newX = Math.random() * 260 - 130;
    const newY = Math.random() * 260 - 130;
    setNoButtonPos({ x: newX, y: newY });

    // Change text randomly for fun
    const phrases = ["Try again!", "Too slow!", "Not today!", "Hehe, catch me!", "No way!"];
    setNoText(phrases[Math.floor(Math.random() * phrases.length)]);
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-y-auto bg-gradient-to-br from-[#FDFCFB] via-[#E2E2E2] to-[#F0F9FF] flex flex-col items-center py-12 px-6 touch-pan-y font-sans">
      
      {/* BACKGROUND DECORATION: Floating Soft Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -40, 0],
              x: [0, 20, 0],
              opacity: [0.3, 0.6, 0.3] 
            }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bg-white/80 blur-3xl rounded-full"
            style={{
              width: 100 + i * 40,
              height: 100 + i * 40,
              top: (i * 12) + "%",
              left: (i % 2 === 0 ? "-10%" : "80%"),
            }}
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="bg-white/70 backdrop-blur-xl p-8 sm:p-12 rounded-[4rem] shadow-[0_40px_100px_rgba(173,216,230,0.5)] max-w-sm w-full text-center relative z-10 my-auto border border-white/40 ring-1 ring-white/20"
      >
        {/* TEDDY GIF AREA with Pulse Glow */}
        <motion.div 
          animate={{ 
            y: [0, -15, 0],
            scale: [1, 1.05, 1] 
          }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} 
          className="w-56 h-56 mx-auto mb-8 flex items-center justify-center relative"
        >
          {/* Animated Glow Behind Teddy */}
          <motion.div 
            animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-tr from-[#F4C2C2] to-[#ADD8E6] blur-[40px] rounded-full" 
          />
          
          <img 
            src="/teddylove.gif" 
            alt="Teddy Love" 
            className="w-full h-full object-contain relative z-10 rounded-3xl drop-shadow-2xl"
            onError={(e) => {
              e.target.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHY5M3Z6ZzRneGZjdXN6eWV6ZzRneGZjdXN6eWV6ZzRneGZjdXN6JmVwPXYxX3N0aWNrZXJzX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/L4lvBps6shvSu8Xv6S/giphy.gif";
            }}
          />
        </motion.div>
        
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[#4682B4] text-[11px] uppercase tracking-[0.6em] font-black mb-4 block"
        >
          Day 4 • The Softest Hug
        </motion.span>

        <h1 className="text-4xl font-serif font-bold text-[#2C3E50] mb-4 leading-[1.1]">
          Vaishnavi, will you be my <span className="text-[#F4C2C2] italic">Teddy</span> forever?
        </h1>
        
        <p className="text-[#7F8C8D] text-sm mb-12 italic leading-relaxed px-2">
          "A teddy bear has no heart, but I’m giving you mine so you can hold it always."
        </p>

        <div className="flex flex-col gap-6 items-center relative">
          {/* THE YES BUTTON: LUXURY STYLE */}
          <motion.button 
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onAccept}
            className="w-full py-6 bg-gradient-to-r from-[#F4C2C2] to-[#FFB6C1] text-white font-black rounded-3xl shadow-[0_20px_40px_rgba(244,194,194,0.4)] hover:shadow-[0_25px_50px_rgba(244,194,194,0.6)] transition-all text-xl uppercase tracking-widest relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Accept Hug 🧸
              <motion.span animate={{ rotate: [0, 20, -20, 0] }} transition={{ repeat: Infinity }}>💖</motion.span>
            </span>
            {/* Shimmer Effect */}
            <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:left-[100%] transition-all duration-1000" />
          </motion.button>

          {/* THE NO BUTTON: PLAYFUL */}
          <motion.button
            onMouseEnter={handleNo}
            animate={{ x: noButtonPos.x, y: noButtonPos.y }}
            className="text-[#ADD8E6] font-bold text-xs py-3 px-10 border-2 border-[#ADD8E6]/20 rounded-full hover:bg-white transition-all shadow-sm active:scale-90"
          >
            {noText}
          </motion.button>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-[#ADD8E6]/30 w-full flex flex-col items-center">
          <div className="bg-white p-1 rounded-full mb-3 shadow-sm">
            <img src="/logo-k.png" alt="K" className="w-10 h-10 object-contain" />
          </div>
          <span className="text-[9px] text-[#4682B4] tracking-[0.5em] uppercase font-black opacity-40">
            Kshanika Digital
          </span>
        </div>
      </motion.div>

      {/* FOOTER DECO: Physical Space for Mobile Browsers */}
      <div className="h-20 w-full flex-none" />
    </div>
  );
};

export default TeddyRequest;