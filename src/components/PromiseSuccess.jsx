"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const PROMISES = [
  "To be your shelter in every storm 🌧️",
  "To hold your hand through every sunrise 🌅",
  "To make you laugh on your darkest days 😊",
  "To choose you, again and again, forever ♾️",
];

export default function PromiseSuccess({ isMuted, audioRef }) {
  const [signed, setSigned] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");
  const [showSignature, setShowSignature] = useState(false);
  const [activePromise, setActivePromise] = useState(0);
  const [sealHoldProgress, setSealHoldProgress] = useState(0);
  const [isHoldingSeal, setIsHoldingSeal] = useState(false);
  const holdInterval = useRef(null);

  const MESSAGE = encodeURIComponent(
    "I sealed our promise forever! Can't wait for Hug Day! ❤️🤝"
  );

  // Play audio on mount
  useEffect(() => {
    if (audioRef?.current) {
      isMuted
        ? audioRef.current.pause()
        : audioRef.current.play().catch(() => { });
    }
  }, [isMuted, audioRef]);

  // Trigger signature animation after a short delay
  useEffect(() => {
    const timer = setTimeout(() => setShowSignature(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Cycle through promises
  useEffect(() => {
    if (!signed) return;
    const interval = setInterval(() => {
      setActivePromise((p) => (p + 1) % PROMISES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [signed]);

  // Countdown timer
  useEffect(() => {
    const calculateTime = () => {
      const targetDate = new Date("2026-02-12T00:00:00+05:30").getTime();
      const now = Date.now();
      const diff = targetDate - now;
      if (diff <= 0) return setTimeLeft("00:00:00");
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(
        `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
      );
    };
    const timer = setInterval(calculateTime, 1000);
    calculateTime();
    return () => clearInterval(timer);
  }, []);

  // Hold-to-seal mechanic
  const startHold = () => {
    if (signed) return;
    setIsHoldingSeal(true);
    holdInterval.current = setInterval(() => {
      setSealHoldProgress((p) => {
        const next = Math.min(p + 2, 100);
        if (next >= 100) {
          clearInterval(holdInterval.current);
          triggerSeal();
        }
        return next;
      });
    }, 30);
  };

  const endHold = () => {
    setIsHoldingSeal(false);
    clearInterval(holdInterval.current);
    if (!signed) {
      setSealHoldProgress(0);
    }
  };

  const triggerSeal = () => {
    setSigned(true);
    // Multi-burst premium confetti
    const fire = (opts) =>
      confetti({
        ...opts,
        colors: ["#ad1457", "#ffb7c5", "#d4af37", "#fff", "#880e4f"],
        disableForReducedMotion: true,
      });

    fire({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
    setTimeout(
      () =>
        fire({
          particleCount: 50,
          spread: 100,
          origin: { y: 0.6, x: 0.3 },
        }),
      200
    );
    setTimeout(
      () =>
        fire({
          particleCount: 50,
          spread: 100,
          origin: { y: 0.6, x: 0.7 },
        }),
      400
    );
    setTimeout(
      () =>
        fire({
          particleCount: 120,
          spread: 140,
          origin: { y: 0.5 },
          startVelocity: 30,
        }),
      700
    );
  };

  const splitTime = timeLeft.split(":");

  return (
    <div className="fixed inset-0 w-full h-full overflow-y-auto overflow-x-hidden bg-[#FFF9FB] text-[#4A0E0E] antialiased touch-pan-y flex flex-col items-center py-10 px-5">
      {/* Textured background */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      {/* Floating symbols */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: ["115vh", "-15vh"],
              x: [0, i % 2 === 0 ? 25 : -25, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 14 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "linear",
            }}
            className="absolute"
            style={{
              left: (i / 16) * 100 + "%",
              fontSize: 14 + (i % 4) * 4,
            }}
          >
            {["🤝", "∞", "💍", "🕊️", "💫", "🤍"][i % 6]}
          </motion.div>
        ))}
      </div>

      {/* Ambient glow orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[-5%] w-48 h-48 bg-[#FFB7C5] rounded-full blur-[60px]"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 15, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[-5%] w-56 h-56 bg-[#AD1457] rounded-full blur-[70px]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center justify-start text-center relative z-10 w-full max-w-sm flex-none"
      >
        {/* Day badge */}
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0em" }}
          animate={{ opacity: 0.7, letterSpacing: "0.5em" }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-[#AD1457] text-[9px] uppercase font-black mb-3"
        >
          Day 5 • The Sacred Vow
        </motion.span>

        {/* THE SACRED SCROLL / CERTIFICATE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative w-full mb-10"
        >
          {/* Outer shimmer border */}
          <div className="absolute -inset-[2px] rounded-[2.2rem] bg-gradient-to-br from-[#d4af37] via-[#FFB7C5] to-[#d4af37] opacity-60" />
          <motion.div
            animate={{ backgroundPosition: ["0% 0%", "200% 200%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-[2px] rounded-[2.2rem] opacity-40"
            style={{
              background:
                "linear-gradient(135deg, transparent 30%, rgba(212,175,55,0.6) 50%, transparent 70%)",
              backgroundSize: "200% 200%",
            }}
          />

          <div className="relative bg-white p-7 rounded-[2rem] shadow-[0_30px_70px_rgba(136,14,79,0.12)] border-[10px] border-double border-[#FFB7C5]/60 overflow-hidden w-full">
            {/* Top gold bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#d4af37] via-[#AD1457] to-[#d4af37]" />

            {/* Corner flourishes */}
            {["top-3 left-3 rotate-0", "top-3 right-3 rotate-90", "bottom-3 left-3 -rotate-90", "bottom-3 right-3 rotate-180"].map(
              (pos, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.15, 0.35, 0.15] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  className={`absolute ${pos} text-[#d4af37] text-xl`}
                >
                  ❧
                </motion.div>
              )
            )}

            {/* Inner watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
              <span className="text-[120px]">🤝</span>
            </div>

            <h2 className="text-[9px] uppercase tracking-[0.5em] font-black text-[#AD1457] mb-5 opacity-60">
              A Sacred Covenant
            </h2>

            {/* Pinky Promise GIF — visual centerpiece */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6, type: "spring", bounce: 0.3 }}
              className="relative flex items-center justify-center mb-5"
            >
              {/* Soft pink glow behind gif */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-32 h-32 bg-[#FFB7C5] rounded-full blur-2xl pointer-events-none"
              />
              <motion.img
                src="/pinky-promise.gif"
                alt="Pinky Promise"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-28 h-28 object-contain drop-shadow-lg pointer-events-none"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-3xl font-serif font-bold text-[#4A0E0E] mb-3 tracking-tight"
            >
              Vow of Eternity
            </motion.h1>

            <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#AD1457]/40 to-transparent mx-auto mb-7" />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-[14px] italic text-[#6D4C41] leading-[1.8] mb-8 px-1 font-medium"
            >
              "I,{" "}
              <span className="text-[#AD1457] font-bold not-italic underline decoration-dotted decoration-[#AD1457]/40 underline-offset-4">
                Atul
              </span>
              , solemnly pledge to be your shelter in the rain, your light in
              the dark, and your constant through all of time's changes. My
              promise to{" "}
              <span className="text-[#AD1457] font-bold not-italic underline decoration-dotted decoration-[#AD1457]/40 underline-offset-4">
                Vaishnavi
              </span>{" "}
              is forever."
            </motion.p>

            {/* ANIMATED SIGNATURE AREA */}
            <div className="flex flex-col items-center gap-2 mb-6">
              <div className="h-14 flex items-center justify-center relative">
                <AnimatePresence>
                  {showSignature && (
                    <motion.div
                      initial={{ clipPath: "inset(0 100% 0 0)" }}
                      animate={{ clipPath: "inset(0 0% 0 0)" }}
                      transition={{ duration: 2.5, ease: "easeInOut" }}
                      className="text-4xl text-[#AD1457] drop-shadow-sm italic relative"
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      Atul Kharkar
                      {/* Sparkle at pen tip */}
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{
                          delay: 2.5,
                          duration: 1.5,
                          repeat: 2,
                        }}
                        className="absolute -right-4 -top-2 text-lg"
                      >
                        ✨
                      </motion.span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-[#4A0E0E]/30 to-transparent" />
              <span className="text-[9px] uppercase tracking-[0.2em] opacity-35 font-bold">
                Official Seal of Truth
              </span>
            </div>

            {/* INTERACTIVE WAX SEAL — Hold to seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="relative mt-6 flex flex-col items-center"
            >
              <div className="relative">
                {/* Pulsing aura */}
                {!signed && (
                  <>
                    <motion.div
                      animate={{ scale: [1, 1.4, 1], opacity: [0.15, 0, 0.15] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-[#AD1457] rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.05, 0.1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      className="absolute inset-0 bg-[#d4af37] rounded-full"
                    />
                  </>
                )}

                {/* Progress ring (SVG) */}
                {!signed && sealHoldProgress > 0 && (
                  <svg
                    className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                    viewBox="0 0 100 100"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="46"
                      fill="none"
                      stroke="#AD1457"
                      strokeWidth="3"
                      strokeDasharray={`${sealHoldProgress * 2.89} 289`}
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                )}

                <motion.button
                  onTouchStart={startHold}
                  onTouchEnd={endHold}
                  onTouchCancel={endHold}
                  onMouseDown={startHold}
                  onMouseUp={endHold}
                  onMouseLeave={endHold}
                  whileTap={!signed ? { scale: 0.92 } : {}}
                  animate={
                    signed
                      ? { rotate: [0, 8], scale: 1 }
                      : isHoldingSeal
                        ? { scale: 0.95 }
                        : {}
                  }
                  className={`relative z-10 w-24 h-24 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-700 select-none ${signed
                    ? "bg-gradient-to-br from-[#AD1457] to-[#880E4F] border-[#d4af37] shadow-[0_0_30px_rgba(173,20,87,0.5)]"
                    : "bg-white border-dashed border-[#AD1457]/25 hover:border-[#AD1457]/50 shadow-inner"
                    }`}
                  style={{ touchAction: "manipulation" }}
                >
                  {signed ? (
                    <motion.div
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                      className="flex flex-col items-center"
                    >
                      <span className="text-[#d4af37] text-lg mb-0.5">♛</span>
                      <span className="text-white text-[9px] font-black tracking-[0.15em] leading-none">
                        SEALED
                      </span>
                      <span className="text-white/50 text-[7px] mt-0.5 italic">
                        forever
                      </span>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="text-xl mb-0.5"
                      >
                        🕯️
                      </motion.span>
                      <span className="text-[#AD1457]/50 text-[8px] font-black uppercase tracking-tight">
                        Hold to Seal
                      </span>
                    </div>
                  )}
                </motion.button>
              </div>

              {!signed && (
                <motion.p
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-[8px] text-[#AD1457]/40 mt-3 uppercase tracking-widest font-bold"
                >
                  Press & hold the seal
                </motion.p>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* REVEALED SECTION — After Sealing */}
        <AnimatePresence>
          {signed && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col items-center w-full"
            >
              {/* Cycling promises */}
              <div className="h-16 flex items-center justify-center mb-8 px-4">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activePromise}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}
                    className="text-[#AD1457] font-serif italic text-base font-medium text-center"
                  >
                    "{PROMISES[activePromise]}"
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Countdown card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-gradient-to-br from-[#AD1457] to-[#880E4F] p-7 rounded-[2.5rem] shadow-[0_25px_60px_rgba(136,14,79,0.35)] w-full text-white mb-8 relative overflow-hidden"
              >
                {/* Decorative blurs */}
                <div className="absolute -top-12 -right-12 w-36 h-36 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-black/10 rounded-full blur-3xl" />
                <div className="absolute top-4 right-4 text-white/[0.04] text-6xl pointer-events-none">
                  🤝
                </div>

                <span className="text-[10px] uppercase tracking-[0.4em] font-black mb-4 block text-[#FFB7C5]">
                  Warmth Arrives In...
                </span>

                {/* Split countdown digits */}
                <div className="flex items-center justify-center gap-2 font-mono">
                  {splitTime.map((unit, i) => (
                    <React.Fragment key={i}>
                      <motion.div
                        key={unit + i}
                        initial={{ scale: 1.1, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white/10 backdrop-blur-sm px-3 py-2 rounded-xl border border-white/10"
                      >
                        <span className="text-3xl font-black tabular-nums">
                          {unit}
                        </span>
                      </motion.div>
                      {i < splitTime.length - 1 && (
                        <motion.span
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="text-2xl font-black text-[#FFB7C5]"
                        >
                          :
                        </motion.span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="mt-2 flex justify-center gap-4 text-[8px] uppercase tracking-widest font-bold text-white/40">
                  <span>Hours</span>
                  <span>Mins</span>
                  <span>Secs</span>
                </div>

                <div className="mt-5 flex items-center justify-center gap-2 opacity-50">
                  <div className="w-6 h-[1px] bg-white/40" />
                  <p className="text-[9px] uppercase tracking-widest font-bold">
                    Hug Day 🤗
                  </p>
                  <div className="w-6 h-[1px] bg-white/40" />
                </div>
              </motion.div>

              {/* WhatsApp CTA */}
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileTap={{ scale: 0.95 }}
                href={`https://wa.me/+919923104703?text=${MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline mb-10"
              >
                <div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl border border-[#FFB7C5]/40 shadow-md hover:shadow-lg transition-shadow">
                  <span className="text-[#AD1457] font-bold text-xs tracking-wide">
                    Our promise is sealed forever! 💌
                  </span>
                </div>
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BRANDING FOOTER */}
        <div className="mt-auto pt-8 border-t border-[#FFB7C5]/30 w-full flex flex-col items-center pb-10">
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
      </motion.div>
    </div>
  );
}