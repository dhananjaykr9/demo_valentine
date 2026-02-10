"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import RoseRequest from "./components/RoseRequest";
import ProposeRequest from "./components/ProposeRequest"; 
import Success from "./components/Success";
import ProposeSuccess from "./components/ProposeSuccess"; 
import CursorTrail from "./components/CursorTrail";
import ValentineRoadmap from "./components/ValentineRoadmap";
import ChocolateRequest from "./components/ChocolateRequest"; // Only one of these!
import ChocolateSuccess from "./components/ChocolateSuccess";
import PromiseRequest from "./components/PromiseRequest";
import PromiseSuccess from "./components/PromiseSuccess";
import JournalMenu from "./components/JournalMenu";
import TeddyRequest from "./components/TeddyRequest";
import TeddySuccess from "./components/TeddySuccess";
import confetti from "canvas-confetti";

const images = [
  "/engagement-rings.jpg", 
  "/first-date.jpg",       
  "/laughing-together.jpg",
  "/traditional-look.jpg"  
];

export default function App() {
  const [accepted, setAccepted] = useState(null); 
  const [petals, setPetals] = useState([]);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const audioInitialized = useRef(false);

  const [day, setDay] = useState(() => {
    const today = new Date();
    
    // Define your target dates clearly
    const roseDay = new Date("2026-02-05T00:00:00");
    const proposeDay = new Date("2026-02-06T00:00:00");
    const chocolateDay = new Date("2026-02-07T00:00:00");
    const teddyDay = new Date("2026-02-08T00:00:00"); 
    const promiseDay = new Date("2026-02-10T00:00:00");
    const archiveDay = new Date("2026-02-15T00:00:00");

    // Order from FUTURE to PAST
    if (today >= archiveDay) return "archive";
    if (today >= promiseDay) return "promise";
    if (today >= teddyDay) return "teddy";
    if (today >= chocolateDay) return "chocolate";
    if (today >= proposeDay) return "propose";
    return "rose";
  });

  useEffect(() => {
    const dayConfigs = {
      rose: { title: "Rose Day 🌹", emoji: "🌹", storage: "roseDayAccepted" },
      propose: { title: "Propose Day 💍", emoji: "💍", storage: "proposeDayAccepted" },
      chocolate: { title: "Chocolate Day 🍫", emoji: "🍫", storage: "chocolateDayAccepted" },
      teddy: { title: "Teddy Day 🧸", emoji: "🧸", storage: "teddyDayAccepted" }, // Added Teddy
      promise: { title: "Promise Day 🤝", emoji: "🤝", storage: "promiseDayAccepted" },
      archive: { title: "Our Story ❤️", emoji: "💝", storage: "roseDayAccepted" }
    };

    const currentConfig = dayConfigs[day] || { title: "Valentine's Week", emoji: "❤️", storage: "roseDayAccepted" };

    document.title = `Atul ❤️ Vaishnavi | ${currentConfig.title}`;

    const favicon = document.getElementById("dynamic-favicon");
    if (favicon) {
      favicon.href = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${currentConfig.emoji}</text></svg>`;
    }

    const hasAccepted = localStorage.getItem(currentConfig.storage);
    setAccepted(hasAccepted === "true");

    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes petal-fall {
        0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
      }
      .petal-anim {
        position: fixed;
        top: -10%;
        user-select: none;
        pointer-events: none;
        z-index: 5;
        animation: petal-fall linear infinite;
      }
    `;
    document.head.appendChild(style);

    const newPetals = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + "%",
      duration: Math.random() * 5 + 7 + "s",
      delay: Math.random() * 5 + "s",
      size: Math.random() * 20 + 10 + "px",
    }));
    setPetals(newPetals);

    return () => {
      if (document.head.contains(style)) document.head.removeChild(style);
    };
  }, [day]);

  useEffect(() => {
    if (!audioRef.current || accepted === null) return;

    let newSrc;
    if (day === "rose") {
      newSrc = accepted ? "/victory.mp3" : "/romantic.mp3";
    } else if (day === "propose") {
      newSrc = accepted ? "/propose.mp3" : "/propose_special.mp3";
    } else if (day === "chocolate") {
      newSrc = accepted ? "/chocolate_success.mp3" : "/chocolate_success.mp3";
    } else if (day === "teddy") {
      newSrc = accepted ? "/teddy_success.mp3" : "/teddy_success.mp3"; // Added Teddy Music
    } else if (day === "promise") {
      // NEW: Added Promise Day Music
      newSrc = accepted ? "/promise_success.mp3" : "/promise_success.mp3";
    }
    
    if (audioRef.current.getAttribute('src') !== newSrc) {
      audioRef.current.src = newSrc;
      audioRef.current.load();
      audioInitialized.current = false; 
    }

    const startAudio = () => {
      if (isMuted || audioInitialized.current) return;
      audioRef.current.play().then(() => {
        audioInitialized.current = true;
        window.removeEventListener("click", startAudio);
        window.removeEventListener("touchstart", startAudio);
      }).catch(() => {});
    };

    if (!isMuted) {
      window.addEventListener("click", startAudio);
      window.addEventListener("touchstart", startAudio);
    } 

    return () => {
      window.removeEventListener("click", startAudio);
      window.removeEventListener("touchstart", startAudio);
    };
  }, [accepted, day, isMuted]); 

  const handleAccept = () => {
    const storageKey = day === "rose" ? "roseDayAccepted" : day === "propose" ? "proposeDayAccepted" : day === "chocolate" ? "chocolateDayAccepted" : day === "teddy" ? "teddyDayAccepted" : "promiseDayAccepted";
    localStorage.setItem(storageKey, "true");
    localStorage.setItem(`${day}AcceptTime`, new Date().toLocaleString());

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: day === "teddy" ? ["#ADD8E6", "#F4C2C2", "#ffffff"] : ["#FFD700", "#ffffff", "#4e342e"],
    });

    setAccepted(true);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (nextMute) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().then(() => {
        audioInitialized.current = true;
      }).catch(() => {});
    }
  };

  if (accepted === null) return <div className="min-h-[100dvh] bg-rose-50" />;

  const bgColor = 
    day === "rose" ? "bg-rose-50" : 
    day === "propose" ? "bg-gradient-to-b from-[#000428] to-[#004e92]" : 
    day === "chocolate" ? "bg-[#efebe9]" : 
    day === "teddy" ? "bg-[#F0F9FF]" : 
    "bg-[#fffafa]";

  const petalColor = day === "rose" ? "text-rose-200" : day === "propose" ? "text-yellow-200/50" : "text-amber-200/50";

  return (
    <div className={`min-h-[100dvh] w-full ${bgColor} relative overflow-y-auto overflow-x-hidden flex flex-col scroll-smooth`}>
      <ValentineRoadmap />
      <CursorTrail />

      {petals.map((p, i) => (
        <React.Fragment key={p.id}>
          {accepted && i % 5 === 0 ? (
            <motion.div
              initial={{ y: "110vh", x: p.left, opacity: 0 }}
              animate={{ y: "-15vh", opacity: [0, 1, 1, 0], rotate: [0, 15, -15] }}
              transition={{ duration: 15, repeat: Infinity, delay: i * 1.5 }}
              className="fixed z-0 pointer-events-none"
            >
              <div className="w-16 h-20 bg-white p-1 shadow-xl border border-rose-100 -rotate-6">
                <img 
                  src={images[i % images.length]} 
                  className="w-full h-14 object-cover" 
                  alt="memory" 
                  onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/150/e11d48/ffffff?text=❤️"; }}
                />
                <div className="text-[6px] text-center mt-1 text-rose-400 font-serif font-bold">Us ❤️</div>
              </div>
            </motion.div>
          ) : (
            <div 
              className={`petal-anim ${petalColor}`} 
              style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay, fontSize: p.size }}
            >
              {day === "rose" ? "🌸" : day === "chocolate" ? "🍫" : day === "teddy" ? "🧸" : "✨"}
            </div>
          )}
        </React.Fragment>
      ))}

      {!isMuted && audioInitialized.current && (
        <div className="fixed top-24 right-8 flex items-end gap-1 h-6 z-[160] pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
              transition={{ repeat: Infinity, duration: 0.6 + i * 0.1, ease: "easeInOut" }}
              className={`w-1 rounded-full ${day === 'rose' ? 'bg-rose-400' : 'bg-blue-400'}`}
            />
          ))}
        </div>
      )}

      <audio ref={audioRef} loop playsInline muted={isMuted} style={{ display: 'none' }} />

      <div className="fixed top-20 left-0 w-full z-[170] pointer-events-none">
          <div className="pointer-events-auto">
            {accepted && <JournalMenu currentDay={day} setDay={setDay} />}
          </div>
      </div>

      <button 
        onClick={(e) => {
          e.stopPropagation();
          localStorage.clear();
          window.location.reload();
        }}
        className="fixed top-4 left-4 z-[200] bg-black/50 text-white text-[8px] p-1 rounded opacity-30 hover:opacity-100 transition-opacity"
      >
        RESET DATA
      </button>

      <button
        onClick={toggleMute}
        className="fixed top-6 right-6 lg:top-auto lg:bottom-10 lg:right-10 z-[160] p-3 md:p-4 bg-white/90 backdrop-blur-sm rounded-full shadow-2xl border border-rose-100 text-xl active:scale-90 transition-transform"
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      <main className="flex-grow flex items-start justify-center relative z-50 w-full min-h-screen overflow-y-auto">
        {accepted ? (
          <div className="w-full h-full pb-28 md:pb-0 flex items-center justify-center">
            {day === "rose" ? (
              <Success isMuted={isMuted} audioRef={audioRef} />
            ) : day === "propose" ? (
              <ProposeSuccess isMuted={isMuted} audioRef={audioRef} />
            ) : day === "chocolate" ? (
              <ChocolateSuccess isMuted={isMuted} audioRef={audioRef} />
            ) : day === "teddy" ? (
              <TeddySuccess isMuted={isMuted} audioRef={audioRef} />
            ) : (
              /* Defaulting to Promise for Day 5 */
              <PromiseSuccess isMuted={isMuted} audioRef={audioRef} />
            )}
          </div>
        ) : (
          <div className="pb-32 lg:pb-0">
            {day === "rose" ? (
              <RoseRequest onAccept={handleAccept} />
            ) : day === "propose" ? (
              <ProposeRequest onAccept={handleAccept} />
            ) : day === "chocolate" ? (
              <ChocolateRequest onAccept={handleAccept} />
            ) : day === "teddy" ? (
              <TeddyRequest onAccept={handleAccept} />
            ) : (
              /* Defaulting to Promise Request */
              <PromiseRequest onAccept={handleAccept} />
            )}
          </div>
        )}
      </main>
    </div>
  );
}