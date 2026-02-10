"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const chocolateTreats = [
  { id: 1, type: "Dark", msg: "You're my dark chocolate—intense, bold, and addictive! 🍫", icon: "🍩", color: "#3E2723" },
  { id: 2, type: "Milk", msg: "Like milk chocolate, you make every rough day smoother. 🥛", icon: "🍫", color: "#795548" },
  { id: 3, type: "Caramel", msg: "You're the sweet, gooey surprise in my every day. 🍮", icon: "🍯", color: "#FFA000" },
  { id: 4, type: "White", msg: "Pure, elegant, and sweet—just like your beautiful heart. 🤍", icon: "🍬", color: "#F5F5F5" }
];

export default function ChocolateSuccess({ isMuted, audioRef }) {
  const [unwrapped, setUnwrapped] = useState([]);
  const [timeLeft, setTimeLeft] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (audioRef?.current) {
      isMuted ? audioRef.current.pause() : audioRef.current.play().catch(() => {});
    }
  }, [isMuted, audioRef]);

  useEffect(() => {
    if (!mounted) return;
    const calculateTime = () => {
      const targetDate = new Date("2026-02-10T00:00:00+05:30").getTime();
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        return;
      }
      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
    };
    const timer = setInterval(calculateTime, 1000);
    calculateTime();
    return () => clearInterval(timer);
  }, [mounted]);

  const toggleUnwrap = (item) => {
    if (!unwrapped.includes(item.id)) {
      setUnwrapped([...unwrapped, item.id]);
      
      // Trigger themed confetti burst
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: [item.color, '#FFD700', '#FFFFFF']
      });
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-y-auto overflow-x-hidden bg-[#FDF5E6] text-[#3E2723] antialiased touch-pan-y flex flex-col items-center py-12 px-6 font-sans">
      
      {/* Dynamic Floating Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: ["110vh", "-10vh"],
              x: [0, i % 2 === 0 ? 20 : -20, 0],
              rotate: 360 
            }}
            transition={{ duration: Math.random() * 15 + 15, repeat: Infinity, delay: i * 1 }}
            className="absolute text-3xl"
            style={{ left: (i * 10) + "%" }}
          >
            {i % 3 === 0 ? "🍫" : i % 3 === 1 ? "🤎" : "✨"}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-start text-center relative z-10 w-full max-w-md flex-none"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-7xl mb-6 drop-shadow-xl"
        >
          💝
        </motion.div>

        <h1 className="text-4xl font-serif font-bold text-[#3E2723] mb-2 leading-tight">
          Assorted Love Box
        </h1>
        <p className="text-[#8D6E63] italic mb-8 text-sm tracking-wide">
          Unwrap your favorite flavor, Vaishnavi!
        </p>

        {/* The Luxury Chocolate Box */}
        <div className="bg-[#3E2723] p-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(62,39,35,0.4)] border-4 border-[#C19A6B] grid grid-cols-2 gap-4 mb-10 w-full max-w-[320px] relative overflow-hidden">
          {/* Subtle Inner Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          
          {chocolateTreats.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleUnwrap(item)}
              className="relative aspect-square cursor-pointer z-10"
            >
              <AnimatePresence mode="wait">
                {!unwrapped.includes(item.id) ? (
                  <motion.div
                    key="wrapped"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ rotateY: 90, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full bg-gradient-to-br from-[#5D4037] to-[#3E2723] rounded-xl shadow-lg border border-white/10 flex flex-col items-center justify-center group"
                  >
                    <div className="w-10 h-10 border-2 border-[#C19A6B]/30 rounded-full flex items-center justify-center group-hover:border-[#C19A6B] transition-colors">
                      <span className="text-[#C19A6B] text-xl">✨</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="unwrapped"
                    initial={{ rotateY: -90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    className="w-full h-full bg-white rounded-xl shadow-inner border-t-4 border-[#C19A6B] flex flex-col items-center justify-center p-2"
                  >
                    <span className="text-4xl mb-1">{item.icon}</span>
                    <span className="text-[9px] font-black uppercase text-[#8D6E63] tracking-tighter">{item.type}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Message Display Area */}
        <div className="h-28 mb-8 px-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {unwrapped.length > 0 ? (
              <motion.p 
                key={unwrapped[unwrapped.length - 1]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-[#5D4037] font-medium italic text-lg leading-relaxed font-serif"
              >
                "{chocolateTreats.find(c => c.id === unwrapped[unwrapped.length - 1]).msg}"
              </motion.p>
            ) : (
              <p className="text-[#A1887F] text-sm animate-pulse">Choose a treat above...</p>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Bar: How many treats revealed */}
        <div className="w-full max-w-[200px] bg-[#EEDCC6] h-1.5 rounded-full mb-12 overflow-hidden">
           <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(unwrapped.length / 4) * 100}%` }}
            className="h-full bg-[#3E2723]"
           />
        </div>

        {/* Teddy Day Lock Card */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[#3E2723] p-10 rounded-[3rem] shadow-[0_25px_60px_rgba(0,0,0,0.3)] w-full text-[#FDF5E6] mb-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
          
          <span className="text-[11px] uppercase tracking-[0.4em] font-black mb-4 block text-[#C19A6B]">
            Next Hug Unlocks In
          </span>
          <div className="font-mono text-4xl md:text-5xl font-black tabular-nums tracking-tighter">
            {mounted ? timeLeft : "00:00:00"}
          </div>
          
          <div className="mt-6 flex items-center justify-center gap-2 opacity-50">
            <div className="w-8 h-[1px] bg-[#FDF5E6]" />
            <p className="text-[10px] uppercase tracking-widest font-bold">Teddy Day 🧸</p>
            <div className="w-8 h-[1px] bg-[#FDF5E6]" />
          </div>
        </motion.div>

        {/* BRANDING FOOTER */}
        <div className="mt-14 pt-6 border-t border-[#F5E6CC] flex flex-col items-center">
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

      <div className="h-20 w-full flex-none" />
    </div>
  );
}