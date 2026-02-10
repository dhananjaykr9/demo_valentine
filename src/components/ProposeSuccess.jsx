"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from 'react-type-animation';

const images = [
  "/engagement-rings.jpg", 
  "/traditional-look.jpg", 
  "/first-date.jpg",
  "/laughing-together.jpg"
];

const FloatingElement = ({ delay = 0, x = "50%", emoji = "✨" }) => (
  <motion.div
    initial={{ y: "110vh", opacity: 0, scale: 0 }}
    animate={{ y: "-10vh", opacity: [0, 0.5, 0], scale: [0.5, 1, 0.8] }}
    transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, delay, ease: "linear" }}
    className="fixed text-amber-300/40 pointer-events-none z-0"
    style={{ left: x }}
  >
    {emoji}
  </motion.div>
);

export default function ProposeSuccess({ isMuted, audioRef }) {
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const acceptTime = typeof window !== "undefined" ? localStorage.getItem("acceptTime") : "";

  useEffect(() => {
    setMounted(true);
    if (audioRef?.current) {
      isMuted ? audioRef.current.pause() : audioRef.current.play().catch(() => {});
    }
  }, [isMuted, audioRef]);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const calculateTime = () => {
      const targetDate = new Date("2026-02-09T00:00:00+05:30").getTime();
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        setIsUnlocked(true);
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(d > 0 
        ? `${d}d ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
        : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
      );
    };

    const timer = setInterval(calculateTime, 1000);
    calculateTime();
    return () => clearInterval(timer);
  }, [mounted]);

  const addToCalendar = () => {
    const event = {
      text: "Atul & Vaishnavi's Wedding 💍",
      dates: "20260208T090000Z/20260208T230000Z"
    };
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.text)}&dates=${event.dates}`;
    window.open(url, '_blank');
  };

  const diffDays = Math.ceil(Math.abs(new Date() - new Date("2026-01-22")) / (1000 * 60 * 60 * 24));

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-amber-50 scrollbar-hide antialiased selection:bg-amber-500/30">
      
      {/* Background Stars - Enhanced with Gold/White variation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              opacity: [0.1, 0.8, 0.1],
              scale: [1, 1.2, 1] 
            }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
            className={`absolute rounded-full ${i % 3 === 0 ? 'bg-amber-200' : 'bg-white'}`}
            style={{
              width: Math.random() * 2 + "px",
              height: Math.random() * 2 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              boxShadow: i % 3 === 0 ? "0 0 5px rgba(251, 191, 36, 0.5)" : "0 0 5px rgba(255, 255, 255, 0.3)"
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-start min-h-full text-center px-6 pt-16 pb-32 relative z-10"
      >
        <FloatingElement x="10%" delay={0} emoji="✨" />
        <FloatingElement x="30%" delay={2} emoji="💍" />
        <FloatingElement x="70%" delay={4} emoji="💎" />
        <FloatingElement x="90%" delay={1} emoji="✨" />

        <motion.div
          initial={{ scale: 0, rotateY: 180 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ type: "spring", stiffness: 120, delay: 0.3 }}
          className="text-8xl mb-8 filter drop-shadow-[0_0_30px_rgba(251,191,36,0.6)]"
        >
          💍
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-400 to-amber-100 leading-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
        >
          Vaishnavi, My Future Wife
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.5 }}
          className="text-slate-300 italic text-lg max-w-sm mb-12 px-4 border-l-2 border-amber-500/40"
        >
          "In your eyes, I've found my home. In your heart, I've found my love. In your soul, I've found my mate."
        </motion.p>

        {/* Cinematic Polaroid Frame - Enhanced with Golden Border Glow */}
        <motion.div 
          initial={{ scale: 0, rotate: -5 }}
          animate={{ scale: 1, rotate: 2 }}
          whileHover={{ scale: 1.02, rotate: 0 }}
          className="relative z-10 w-72 h-80 md:w-80 md:h-96 mb-16 border-[12px] border-slate-900 shadow-[0_0_40px_rgba(0,0,0,0.9),0_0_20px_rgba(251,191,36,0.1)] rounded-sm overflow-hidden bg-slate-900 group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent z-20 pointer-events-none group-hover:translate-x-full transition-transform duration-1000" />
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              initial={{ opacity: 0, scale: 1.1, filter: "grayscale(100%) brightness(0.5)" }}
              animate={{ opacity: 1, scale: 1, filter: "grayscale(0%) brightness(1)" }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1.5 }}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = "https://via.placeholder.com/600/1e293b/fbbf24?text=Our+Memories"; }}
            />
          </AnimatePresence>
          <div className="absolute bottom-2 left-0 right-0 text-[10px] text-amber-400 font-mono tracking-[0.3em] uppercase bg-slate-950/90 backdrop-blur-md py-1 border-y border-amber-500/10">
            Locked in Forever
          </div>
        </motion.div>

        {/* Countdown to Chocolate Day - Enhanced Glassmorphism & Gold Stroke */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12 p-8 bg-gradient-to-br from-slate-900/80 to-slate-800/40 backdrop-blur-2xl border border-amber-500/30 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.6)] w-full max-w-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
          <span className="text-[10px] text-amber-400 uppercase tracking-[0.4em] font-black mb-3 block opacity-90">
            {isUnlocked ? "✨ The Sweetness Begins ✨" : "Chocolate Day Surprise In"}
          </span>
          <div className={`font-mono text-3xl md:text-4xl font-black tabular-nums tracking-tighter ${isUnlocked ? 'text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500' : 'text-white'}`}>
            {mounted ? timeLeft : "00:00:00"}
          </div>
        </motion.div>

        {/* Stats Grid - Enhanced with Soft Amber Shadows */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-12">
          {[
            { label: "Days Together", value: `~${diffDays}`, icon: "⏳" },
            { label: "Love Level", value: "MAX", icon: "👑" },
            { label: "Vows Taken", value: "∞", icon: "💎" },
            { label: "Our Future", value: "Blessed", icon: "🏠" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + (i * 0.1) }}
              whileHover={{ y: -5, borderColor: "rgba(251, 191, 36, 0.5)", backgroundColor: "rgba(15, 23, 42, 0.8)" }}
              className="bg-slate-900/80 backdrop-blur-md border border-amber-500/20 p-4 rounded-2xl flex flex-col items-center transition-all shadow-lg"
            >
              <span className="text-2xl mb-1 filter drop-shadow-md">{stat.icon}</span>
              <span className="text-xl font-bold text-amber-300 tracking-tight">{stat.value}</span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(245, 158, 11, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowLetter(true)}
          className="relative overflow-hidden group bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-black px-12 py-5 rounded-full shadow-[0_10px_20px_rgba(245,158,11,0.3)] uppercase tracking-widest text-sm mb-16 border-t border-white/20"
        >
          <span className="relative z-10">Read My Vow 💌</span>
          <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </motion.button>

        {/* Branding - Softened Gray to Gold */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center group cursor-default"
        >
          <img src="/logo-k.png" className="w-10 h-10 mb-2 grayscale invert opacity-50 group-hover:opacity-100 transition-opacity" alt="Kshanika Digital" />
          <p className="text-[10px] tracking-[0.3em] uppercase text-amber-200/60 group-hover:text-amber-200 transition-colors">Kshanika Digital</p>
        </motion.div>
      </motion.div>

      {/* Letter Modal - Replaced pure black with Deep Slate & Gold accents */}
      <AnimatePresence>
        {showLetter && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-2xl p-6"
          >
            <motion.div 
              initial={{ y: 100, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 100, opacity: 0, scale: 0.9 }}
              className="bg-slate-900 border border-amber-500/30 border-t-[10px] border-t-amber-500 p-10 rounded-2xl max-w-md w-full relative shadow-[0_0_80px_rgba(251,191,36,0.15)]"
            >
              <button 
                onClick={() => setShowLetter(false)} 
                className="absolute top-4 right-6 text-slate-400 text-3xl hover:text-amber-500 transition-colors"
              >
                ×
              </button>
              <div className="font-serif text-slate-200 leading-relaxed text-left text-lg">
                <TypeAnimation
                  sequence={[
                    "My Dearest Vaishnavi,\n\nIn this lifetime and the next, it will always be you. I promise to be your home, your safe haven, and your best friend.\n\nThank you for choosing me to walk this beautiful journey with you.\n\nI love you, forever. 💍",
                    1000,
                  ]}
                  speed={50}
                  style={{ whiteSpace: 'pre-line', display: 'inline-block' }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}