"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NO_PHRASES = [
  "Nice try! 😏",
  "Nope, can't escape!",
  "You sure? 🥺",
  "Think again!",
  "Vaishnavi won't stop! 💕",
  "Too slow! 😜",
  "Not an option!",
  "Forever means forever!",
];

const PromiseRequest = ({ onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noText, setNoText] = useState("Maybe later...");
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);

  const handleNo = () => {
    const newX = Math.random() * 280 - 140;
    const newY = Math.random() * 280 - 140;
    setNoButtonPos({ x: newX, y: newY });
    setNoText(NO_PHRASES[noCount % NO_PHRASES.length]);
    setNoCount((p) => p + 1);
    // Yes button grows with each "No" attempt
    setYesScale((p) => Math.min(p + 0.04, 1.25));
  };

  // Floating symbols
  const FloatingSymbols = useMemo(
    () => (
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-15">
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: ["-10vh", "115vh"],
              x: [0, i % 2 === 0 ? 20 : -20, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 12 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.9,
            }}
            className="absolute"
            style={{
              left: (i / 14) * 100 + "%",
              fontSize: 14 + (i % 4) * 4,
            }}
          >
            {["∞", "🤝", "💍", "🕊️", "💫", "🤍", "💞"][i % 7]}
          </motion.div>
        ))}
      </div>
    ),
    []
  );

  return (
    <div className="fixed inset-0 w-full h-full overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#FFF9FB] via-[#FFF0F5] to-[#FFF9FB] flex flex-col items-center py-10 px-5 touch-pan-y font-sans">
      {/* Textured overlay */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      {FloatingSymbols}

      {/* Ambient glow orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 25, 0],
            y: [0, -15, 0],
            opacity: [0.12, 0.22, 0.12],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[8%] left-[-8%] w-52 h-52 bg-[#FFB7C5] rounded-full blur-[65px]"
        />
        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 12, 0],
            opacity: [0.08, 0.16, 0.08],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[15%] right-[-8%] w-48 h-48 bg-[#AD1457] rounded-full blur-[70px]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className="relative z-10 my-auto w-full max-w-sm"
      >
        {/* Outer shimmer border */}
        <div className="absolute -inset-[2px] rounded-[3.2rem] bg-gradient-to-br from-[#d4af37] via-[#FFB7C5] to-[#d4af37] opacity-50" />
        <motion.div
          animate={{ backgroundPosition: ["0% 0%", "200% 200%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-[2px] rounded-[3.2rem] opacity-30"
          style={{
            background:
              "linear-gradient(135deg, transparent 30%, rgba(212,175,55,0.6) 50%, transparent 70%)",
            backgroundSize: "200% 200%",
          }}
        />

        <div className="relative bg-white/85 backdrop-blur-xl p-8 rounded-[3rem] shadow-[0_30px_80px_rgba(136,14,79,0.15)] w-full text-center overflow-hidden border-[8px] border-double border-[#FFB7C5]/40">
          {/* Top accent bar */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#d4af37] via-[#AD1457] to-[#d4af37]" />

          {/* Corner flourishes */}
          {[
            "top-3 left-4 rotate-0",
            "top-3 right-4 rotate-90",
            "bottom-3 left-4 -rotate-90",
            "bottom-3 right-4 rotate-180",
          ].map((pos, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.12, 0.3, 0.12] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.4,
              }}
              className={`absolute ${pos} text-[#d4af37] text-lg`}
            >
              ❧
            </motion.div>
          ))}

          {/* PROMISE GIF AREA */}
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.04, 1] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-44 h-44 mx-auto mb-6 flex items-center justify-center relative"
          >
            {/* Animated glow */}
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-tr from-[#FFB7C5] to-[#AD1457] blur-[35px] rounded-full"
            />
            {/* ROUNDED GIF IMAGE */}
            <img
              src="/pinky-promise.gif"
              className="w-full h-full pointer-events-none object-cover relative z-10 drop-shadow-xl rounded-3xl"
              alt="Pinky Swear Promise"
              onError={(e) => {
                e.target.src = "/promise1.gif";
              }}
            />
          </motion.div>

          {/* Day badge */}
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0em" }}
            animate={{ opacity: 0.6, letterSpacing: "0.5em" }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-[#880e4f] text-[9px] uppercase font-black mb-4 block"
          >
            Day 5 • Sacred Vows
          </motion.span>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-[26px] font-serif font-bold text-[#4a0e0e] mb-5 leading-tight"
          >
            Vaishnavi, will you{" "}
            <span className="text-[#d81b60] underline decoration-wavy decoration-[#FFB7C5] underline-offset-4">
              promise
            </span>{" "}
            to stay forever?
          </motion.h1>

          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#AD1457]/30 to-transparent mx-auto mb-5" />

          {/* Quote */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-[#6d4c41] text-[13px] mb-10 italic leading-relaxed px-3 font-medium"
          >
            "Promises are the strings that tie two hearts together. I
            promise to be yours in every lifetime."
          </motion.p>

          {/* BUTTONS */}
          <div className="flex flex-col gap-5 relative items-center">
            {/* Yes Button — grows with each No attempt */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onAccept}
              animate={{ scale: yesScale }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="z-50 w-full py-5 bg-gradient-to-r from-[#d81b60] to-[#ad1457] text-white font-black rounded-2xl shadow-[0_15px_35px_rgba(216,27,96,0.3)] hover:shadow-[0_20px_45px_rgba(216,27,96,0.4)] transition-shadow relative overflow-hidden group border-t border-white/20"
            >
              <span className="relative z-10 text-lg uppercase tracking-widest flex items-center justify-center gap-2">
                I Promise, Atul 🤝
              </span>
              {/* Shimmer sweep */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700" />
            </motion.button>

            {/* Elusive No Button */}
            <motion.button
              onMouseEnter={handleNo}
              onTouchStart={handleNo}
              animate={{
                x: noButtonPos.x,
                y: noButtonPos.y,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="text-[#ad1457]/40 font-bold text-[11px] py-2.5 px-7 border-2 border-[#ad1457]/10 rounded-full transition-colors hover:bg-white/50 active:scale-90"
            >
              {noText}
            </motion.button>

            {/* Playful hint after a few No attempts */}
            <AnimatePresence>
              {noCount >= 3 && (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[9px] text-[#AD1457]/40 italic font-medium"
                >
                  Hint: There's only one right answer! 💕
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* BRANDING FOOTER */}
          <div className="mt-8 pt-8 border-t border-[#FFB7C5]/30 w-full flex flex-col items-center pb-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="bg-[#3E2723] p-2 rounded-full mb-2 shadow-lg border border-white/10"
            >
              <img
                src="/logo-k.png"
                className="w-7 h-7 object-contain"
                alt="Kshanika Digital"
              />
            </motion.div>
            <span className="text-[8px] tracking-[0.4em] uppercase text-[#4A0E0E]/30 font-black">
              Kshanika Digital
            </span>
          </div>
        </div>
      </motion.div>

      <div className="h-20 w-full flex-none" />
    </div>
  );
};

export default PromiseRequest;
