/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { GameStage, Particle } from "./types";
import StageOne from "./components/StageOne";
import StageTwo from "./components/StageTwo";
import StageThree from "./components/StageThree";
import StageFour from "./components/StageFour";
import { RefreshCw, Play, Volume2, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [stage, setStage] = useState<GameStage>(GameStage.CAMOUFLAGE);
  const [isInverted, setIsInverted] = useState(false);
  const [flickerIntensity, setFlickerIntensity] = useState(0);
  const [glitchedText, setGlitchedText] = useState("");
  const [isGlitching, setIsGlitching] = useState(false);

  // Grains/Dust Canvas elements (Stage 1 & 2 background particles)
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const mouseCoords = useRef({ x: 0, y: 0 });
  const localParticles = useRef<Particle[]>([]);

  // Glitched characters corpus
  const CORRUPTED_STRINGS = [
    "轻轨沿线 §Øℵ✟ 心理健康与 §Øℵ✟ 综合服务网",
    "DEPT: CRIT_GEOMETRY_CREASE_DETECTION_STABLE",
    "WARN: SPACE COGNITION BIAS DETECTED IN SECTOR 414",
    "§Øℵ✟☠▞░█☠☢ 414_RESONANCE_HAUNT §Øℵ✟☠▞░█☠☢"
  ];

  // Particle tracking loop for Stage 1/2
  useEffect(() => {
    if (stage === GameStage.CAMOUFLAGE || stage === GameStage.EVALUATION) {
      const canvas = bgCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      let animationFrameId: number;

      // Render loop
      const drawGrains = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and render black dust particles (representing spatial residue)
        localParticles.current.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          // Slowly fade out
          p.opacity -= 0.012;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 0, 0, ${p.opacity * 0.05})`; // Max opacity 0.05 as requested
          ctx.fill();
        });

        // Retention
        localParticles.current = localParticles.current.filter((p) => p.opacity > 0);

        animationFrameId = requestAnimationFrame(drawGrains);
      };

      drawGrains();

      const handleMouseMove = (e: MouseEvent) => {
        mouseCoords.current = { x: e.clientX, y: e.clientY };

        // Spawn a packet of lightweight particles on movement
        if (Math.random() < 0.25) {
          localParticles.current.push({
            id: Math.random(),
            x: e.clientX,
            y: e.clientY,
            size: Math.random() * 2.5 + 0.5,
            opacity: 1.0,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
          });
        }
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", handleMouseMove);
        cancelAnimationFrame(animationFrameId);
      };
    }
  }, [stage]);

  // Handle high frequency hover option glitches
  const triggerHoverGlitch = () => {
    setIsGlitching(true);
    setGlitchedText(CORRUPTED_STRINGS[Math.floor(Math.random() * CORRUPTED_STRINGS.length)]);
    
    // Lasts exactly 0.5 seconds as requested (0.3s)
    setTimeout(() => {
      setIsGlitching(false);
    }, 300);
  };

  // Trigger rapid negative color flicker sequence
  const triggerGlobalFlicker = (intensity: number) => {
    setFlickerIntensity(intensity);
  };

  // Run the flicker timer
  useEffect(() => {
    if (flickerIntensity > 0) {
      const interval = setInterval(() => {
        setIsInverted((prev) => !prev);
        setFlickerIntensity((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            // Revert back or keep inverted depending on final stages
            if (stage === GameStage.CAMOUFLAGE || stage === GameStage.EVALUATION) {
              setIsInverted(false);
            } else {
              setIsInverted(true); // Permanent inverted background for Stage 3
            }
            return 0;
          }
          return prev - 1;
        });
      }, 80); // Fast flashing

      return () => clearInterval(interval);
    }
  }, [flickerIntensity, stage]);

  const handleCompleteSurvey = () => {
    // Stage 2 completed
    setIsInverted(true); // Switch to permanent inverted negative color mode
    setStage(GameStage.RITUAL_COGNITIVE);
    triggerGlobalFlicker(5);
  };

  // Reset core system to play again
  const handleReboot = () => {
    setStage(GameStage.CAMOUFLAGE);
    setIsInverted(false);
    setFlickerIntensity(0);
    setFocusedItemIdRef(null);
  };

  const setFocusedItemIdRef = (val: any) => {};

  return (
    <div
      id="app-root-container"
      style={{
        filter: isInverted ? "invert(1)" : "none",
        backgroundColor: isInverted ? "#030305" : "#f7f7f7",
        transition: "filter 0.3s ease, background-color 0.4s ease"
      }}
      className={`min-h-screen relative flex flex-col items-center justify-center p-0 md:p-4 selection:bg-red-800 selection:text-white ${
        flickerIntensity > 0 ? "space-corrupted" : ""
      }`}
    >
      {/* Background drifting grain particles for routine phases */}
      {(stage === GameStage.CAMOUFLAGE || stage === GameStage.EVALUATION) && (
        <canvas
          ref={bgCanvasRef}
          className="absolute inset-0 z-0 pointer-events-none opacity-80"
        />
      )}

      {/* Main Game Interface Router */}
      <div className="w-full z-10">
        <AnimatePresence mode="wait">
          {stage === GameStage.CAMOUFLAGE && (
            <motion.div
              key="stage-one"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <StageOne
                onStartEvaluation={() => setStage(GameStage.EVALUATION)}
                glitchedText={glitchedText}
                isGlitching={isGlitching}
              />
            </motion.div>
          )}

          {stage === GameStage.EVALUATION && (
            <motion.div
              key="stage-two"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
            >
              <StageTwo
                onComplete={handleCompleteSurvey}
                glitchedText={glitchedText}
                isGlitching={isGlitching}
                onHoverOption={triggerHoverGlitch}
              />
            </motion.div>
          )}

          {stage === GameStage.RITUAL_COGNITIVE && (
            <motion.div
              key="stage-three"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <StageThree
                onUnlockGallery={() => setStage(GameStage.COLLAGE_GALLERY)}
                triggerGlobalFlicker={triggerGlobalFlicker}
                isGlitching={isGlitching}
                glitchedText={glitchedText}
              />
            </motion.div>
          )}

          {stage === GameStage.COLLAGE_GALLERY && (
            <motion.div
              key="stage-four"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full"
            >
              <StageFour
                onSeverConnection={() => setStage(GameStage.SHUTDOWN)}
                isGlitching={isGlitching}
                glitchedText={glitchedText}
              />
            </motion.div>
          )}

          {stage === GameStage.SHUTDOWN && (
            <motion.div
              key="stage-shutdown"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black z-[999999] flex flex-col items-center justify-center p-6 text-center select-none"
            >
              <div className="space-y-4 max-w-sm">
                <div className="w-16 h-16 border-2 border-dashed border-red-900 rounded-full flex items-center justify-center text-red-950 mx-auto animate-spin duration-[8s]">
                  [X]
                </div>
                <h2 className="text-gray-900 font-serif text-sm tracking-widest font-bold select-none uppercase">
                  CONNECTION_TERMINATED / 观测连接彻底断开
                </h2>
                <p className="text-gray-950 font-mono text-[10px] leading-relaxed">
                  江城市时空A面规划已恢复完全物理受控隔离。此设备上的一切反向观测路径、测绘员张伟留存日志已全数被格式化覆写归零。
                </p>
                <div className="pt-6">
                  <button
                    id="btn-reinitiate-app"
                    onClick={handleReboot}
                    className="text-[9px] font-mono text-gray-900 hover:text-red-800 transition-colors duration-150 tracking-widest"
                  >
                    [重新建立连接 (RESET_CONNECTION)]
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Atmospheric World Status Margin HUD (Only visible in light phase) */}
      {(stage === GameStage.CAMOUFLAGE || stage === GameStage.EVALUATION) && (
        <div className="mt-8 font-mono text-[9px] text-[#222222] flex items-center justify-between w-full max-w-xl px-4 select-none uppercase tracking-widest opacity-40">
          <span>TIME_OFFSET: 11:44:04 PM</span>
          <span>ANOMALY_INDEX: A-ST-STABLE</span>
        </div>
      )}
    </div>
  );
}
