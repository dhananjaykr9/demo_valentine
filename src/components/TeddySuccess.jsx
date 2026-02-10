"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import confetti from "canvas-confetti";

const HUG_MESSAGES = [
  { at: 25, text: "Atul's warming up! 🤗", emoji: "💕" },
  { at: 50, text: "Half-way hugged! So cozy!", emoji: "🧸" },
  { at: 75, text: "Almost there... squeeze tighter!", emoji: "💖" },
  { at: 100, text: "Maximum love reached!", emoji: "❤️‍🔥" },
];

export default function TeddySuccess({ isMuted, audioRef }) {
  const [hugPower, setHugPower] = useState(0);
  const [isHugging, setIsHugging] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");
  const [tapCount, setTapCount] = useState(0);
  const [milestone, setMilestone] = useState(null);
  const [showComplete, setShowComplete] = useState(false);
  const controls = useAnimation();
  const milestoneTimeout = useRef(null);

  const MESSAGE = encodeURIComponent("I can't wait for the next surprise! ❤️");

  // Play audio on mount
  useEffect(() => {
    if (audioRef?.current) {
      isMuted ? audioRef.current.pause() : audioRef.current.play().catch(() => { });
    }
  }, [isMuted, audioRef]);

  // Countdown to Promise Day
  useEffect(() => {
    const calculateTime = () => {
      const targetDate = new Date("2026-02-11T00:00:00+05:30").getTime();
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
    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Check milestones
  const checkMilestone = useCallback(
    (power) => {
      const hit = HUG_MESSAGES.find(
        (m) => power >= m.at && hugPower < m.at
      );
      if (hit) {
        setMilestone(hit);
        clearTimeout(milestoneTimeout.current);
        milestoneTimeout.current = setTimeout(
          () => setMilestone(null),
          2500
        );

        // Small confetti burst on milestone
        confetti({
          particleCount: 25 + hit.at * 0.5,
          spread: 50,
          origin: { y: 0.5 },
          colors: ["#F4C2C2", "#ADD8E6", "#FFFFFF", "#B0E0E6", "#FFD700"],
        });
      }
    },
    [hugPower]
  );

  // Hold-to-hug interval
  useEffect(() => {
    let interval;
    if (isHugging && hugPower < 100) {
      interval = setInterval(() => {
        setHugPower((p) => {
          const next = Math.min(p + 1, 100);
          if (next === 100 && p < 100) {
            // Big celebration!
            const fire = (opts) =>
              confetti({
                ...opts,
                colors: ["#F4C2C2", "#ADD8E6", "#FFFFFF", "#B0E0E6", "#FFD700", "#FF69B4"],
                disableForReducedMotion: true,
              });
            fire({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
            setTimeout(() => fire({ particleCount: 60, spread: 120, origin: { y: 0.4, x: 0.3 } }), 250);
            setTimeout(() => fire({ particleCount: 60, spread: 120, origin: { y: 0.4, x: 0.7 } }), 500);
            setTimeout(() => fire({ particleCount: 140, spread: 160, origin: { y: 0.5 }, startVelocity: 35 }), 800);
            setTimeout(() => setShowComplete(true), 600);
          }
          return next;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isHugging, hugPower]);

  // Tap handler
  const handleTap = useCallback(() => {
    if (hugPower < 100) {
      const next = Math.min(hugPower + 3, 100);
      checkMilestone(next);
      setHugPower(next);
      setTapCount((prev) => prev + 1);
      controls.start({
        scale: [1, 1.08, 1],
        transition: { duration: 0.2 },
      });

      if (next >= 100) {
        const fire = (opts) =>
          confetti({
            ...opts,
            colors: ["#F4C2C2", "#ADD8E6", "#FFFFFF", "#B0E0E6", "#FFD700", "#FF69B4"],
          });
        fire({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
        setTimeout(() => fire({ particleCount: 60, spread: 120, origin: { y: 0.4, x: 0.3 } }), 250);
        setTimeout(() => fire({ particleCount: 60, spread: 120, origin: { y: 0.4, x: 0.7 } }), 500);
        setTimeout(() => setShowComplete(true), 600);
      }
    }
  }, [hugPower, controls, checkMilestone]);

  // Background clouds
  const BackgroundClouds = useMemo(
    () => (
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30 z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ x: [0, 20, 0], y: [0, -12, 0] }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bg-white rounded-full blur-[40px]"
            style={{
              width: 120 + i * 30,
              height: 80 + i * 18,
              top: i * 16 + "%",
              left: i % 2 === 0 ? "-10%" : "80%",
            }}
          />
        ))}
      </div>
    ),
    []
  );

  // Floating emojis
  const FloatingEmojis = useMemo(
    () => (
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20 z-0">
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: ["115vh", "-15vh"],
              x: [0, i % 2 === 0 ? 15 : -15, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "linear",
            }}
            className="absolute"
            style={{
              left: (i / 14) * 100 + "%",
              fontSize: 12 + (i % 3) * 5,
            }}
          >
            {["🧸", "💕", "🤗", "💖", "✨", "🤍", "🫧"][i % 7]}
          </motion.div>
        ))}
      </div>
    ),
    []
  );

  const splitTime = timeLeft.split(":");

  // Hug power color interpolation
  const barGlow =
    hugPower > 75
      ? "shadow-[0_0_20px_rgba(244,194,194,0.5)]"
      : hugPower > 50
        ? "shadow-[0_0_12px_rgba(173,216,230,0.4)]"
        : "shadow-md";

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-[#F0F9FF] via-[#F5F0FF] to-[#E0F2FE] selection:bg-none overflow-x-hidden touch-auto">
      {BackgroundClouds}
      {FloatingEmojis}

      {/* Ambient glow orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{
            x: [0, 25, 0],
            y: [0, -15, 0],
            opacity: [0.12, 0.22, 0.12],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[-8%] w-52 h-52 bg-[#ADD8E6] rounded-full blur-[60px]"
        />
        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 12, 0],
            opacity: [0.1, 0.18, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[25%] right-[-8%] w-56 h-56 bg-[#F4C2C2] rounded-full blur-[65px]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center py-10 px-5 w-full max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center w-full"
        >
          {/* Day badge */}
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0em" }}
            animate={{ opacity: 0.7, letterSpacing: "0.45em" }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[#4682B4] text-[9px] uppercase font-black mb-2"
          >
            Day 4 • The Cuddle Session
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-3xl font-extrabold text-[#4682B4] mb-1 font-serif tracking-tight"
          >
            Hug Atul's Teddy! 🧸
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[#778899] text-[10px] mb-8 tracking-wide italic font-medium"
          >
            Hold to hug or tap to send Atul's love to Vaishnavi!
          </motion.p>

          {/* PROGRESS BAR */}
          <div
            className={`w-full max-w-[260px] h-9 bg-white/50 backdrop-blur-md rounded-full mb-4 overflow-hidden border border-white p-1 relative transition-shadow duration-500 ${barGlow}`}
          >
            <motion.div
              className="h-full rounded-full relative overflow-hidden"
              initial={false}
              animate={{ width: `${hugPower}%` }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              style={{
                background:
                  hugPower < 50
                    ? "linear-gradient(to right, #ADD8E6, #B0E0E6)"
                    : hugPower < 80
                      ? "linear-gradient(to right, #ADD8E6, #F4C2C2, #B0E0E6)"
                      : "linear-gradient(to right, #F4C2C2, #FF69B4, #FFD700)",
              }}
            >
              {/* Shimmer effect on bar */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[9px] font-black text-[#4682B4] uppercase tracking-widest drop-shadow-sm">
                {hugPower}% Hugged
              </span>
            </div>
          </div>

          {/* Milestone toast */}
          <div className="h-8 mb-4 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {milestone && (
                <motion.div
                  key={milestone.at}
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[#ADD8E6]/40 shadow-sm"
                >
                  <span className="text-[10px] font-bold text-[#4682B4]">
                    {milestone.emoji} {milestone.text}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* TEDDY AREA */}
          <div className="relative mb-8">
            {/* Pulsing glow behind teddy */}
            <motion.div
              animate={{
                scale: isHugging ? [1, 1.3, 1] : [1, 1.1, 1],
                opacity: isHugging
                  ? [0.2, 0.4, 0.2]
                  : hugPower > 50
                    ? [0.05, 0.15, 0.05]
                    : 0,
              }}
              transition={{ duration: isHugging ? 1 : 2, repeat: Infinity }}
              className="absolute inset-[-20px] bg-[#F4C2C2] rounded-full blur-2xl pointer-events-none"
            />

            {/* Second glow ring */}
            <AnimatePresence>
              {isHugging && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 2, opacity: 0.15 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#ADD8E6] rounded-full blur-3xl pointer-events-none"
                />
              )}
            </AnimatePresence>

            <motion.div
              onTouchStart={() => setIsHugging(true)}
              onTouchEnd={() => setIsHugging(false)}
              onTouchCancel={() => setIsHugging(false)}
              onMouseDown={() => setIsHugging(true)}
              onMouseUp={() => setIsHugging(false)}
              onMouseLeave={() => setIsHugging(false)}
              onClick={handleTap}
              animate={controls}
              style={{ touchAction: "manipulation" }}
              className="relative w-44 h-44 cursor-pointer select-none active:scale-95 transition-transform"
            >
              {/* Teddy image — switches to teddylove.gif at 100% */}
              <motion.img
                src={showComplete ? "/teddylove.gif" : "/teddy.gif"}
                alt="Teddy"
                className="w-full h-full object-contain pointer-events-none drop-shadow-lg"
                animate={
                  isHugging
                    ? { rotate: [-2, 2, -2], scale: [1, 1.03, 1] }
                    : {}
                }
                transition={{ repeat: Infinity, duration: 0.4 }}
              />

              {/* Floating emoji on tap */}
              <AnimatePresence>
                {(isHugging || tapCount > 0) && (
                  <motion.div
                    key={tapCount}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: -110, scale: 1.1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-3xl mb-1">
                        {
                          ["🧸", "💖", "❤️", "🤗", "💕", "✨"][
                          tapCount % 6
                          ]
                        }
                      </span>
                      <span className="bg-white/90 text-[#4682B4] text-[8px] px-2 py-1 rounded-full font-black shadow-sm border border-[#ADD8E6] whitespace-nowrap">
                        Atul ❤️ Vaishnavi
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sparkle ring when hugging */}
              {isHugging && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-[-10px] pointer-events-none"
                >
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <motion.span
                      key={deg}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: deg / 360,
                      }}
                      className="absolute text-sm"
                      style={{
                        top: `${50 + 48 * Math.sin((deg * Math.PI) / 180)}%`,
                        left: `${50 + 48 * Math.cos((deg * Math.PI) / 180)}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      ✨
                    </motion.span>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* COMPLETION SECTION */}
          <AnimatePresence>
            {showComplete && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center w-full"
              >
                {/* Love message card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="relative bg-white/80 backdrop-blur-md p-6 rounded-[1.8rem] border border-white shadow-lg mb-8 mx-2 overflow-hidden"
                >
                  {/* Subtle shimmer */}
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-[#F4C2C2]/20 to-transparent pointer-events-none"
                  />
                  <div className="absolute top-2 right-3 text-white/[0.06] text-5xl pointer-events-none">
                    🧸
                  </div>
                  <p className="text-[#4682B4] font-serif italic text-[15px] leading-relaxed font-medium relative z-10">
                    "A hug for you, Vaishnavi! From Atul with all his love.
                    You're the softest, most special part of his world. ❤️"
                  </p>
                </motion.div>

                {/* Countdown card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-[#4682B4] to-[#5F9EA0] p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(70,130,180,0.35)] w-full text-white mb-8 relative overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/10 rounded-full blur-2xl" />
                  <div className="absolute top-3 right-3 text-white/[0.05] text-5xl pointer-events-none">
                    🤝
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.3em] font-black mb-4 block opacity-80">
                    Next Promise Day In...
                  </span>

                  {/* Split countdown digits */}
                  <div className="flex items-center justify-center gap-2 font-mono">
                    {splitTime.map((unit, i) => (
                      <React.Fragment key={i}>
                        <motion.div
                          key={unit + i}
                          initial={{ scale: 1.05, opacity: 0.8 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/10"
                        >
                          <span className="text-2xl font-black tabular-nums">
                            {unit}
                          </span>
                        </motion.div>
                        {i < splitTime.length - 1 && (
                          <motion.span
                            animate={{ opacity: [1, 0.3, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="text-xl font-black text-white/60"
                          >
                            :
                          </motion.span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="mt-2 flex justify-center gap-4 text-[7px] uppercase tracking-widest font-bold text-white/40">
                    <span>Hours</span>
                    <span>Mins</span>
                    <span>Secs</span>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2">
                    <div className="w-6 h-[1px] bg-white/30" />
                    <p className="text-[8px] uppercase tracking-widest font-bold opacity-60 italic">
                      🔒 Secret Promise Unlocking
                    </p>
                    <div className="w-6 h-[1px] bg-white/30" />
                  </div>
                </motion.div>

                {/* WhatsApp CTA */}
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/+919923104703?text=${MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline mb-10"
                >
                  <div className="bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-xl border border-[#ADD8E6]/40 shadow-md hover:shadow-lg transition-shadow">
                    <span className="text-[#4682B4] font-bold text-xs">
                      I can't wait for the next! 💌
                    </span>
                  </div>
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* BRANDING FOOTER */}
          <div className="mt-4 pt-6 border-t border-[#ADD8E6]/20 w-full flex flex-col items-center pb-10">
            <div className="bg-white p-1 rounded-full mb-2 shadow-sm">
              <img
                src="/logo-k.png"
                alt="K"
                className="w-8 h-8 object-contain"
              />
            </div>
            <span className="text-[8px] text-[#4682B4] tracking-[0.4em] uppercase font-black opacity-35">
              Kshanika Digital
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}