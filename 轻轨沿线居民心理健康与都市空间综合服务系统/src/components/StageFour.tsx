/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { GameStage } from "../types";
import { ASSETS } from "../assets";
import regeneratedEye from "../assets/images/regenerated_image_1781089724407.jpg";
import regeneratedGoat from "../assets/images/regenerated_image_1781089716350.png";
import regeneratedPedestrians from "../assets/images/regenerated_image_1781089730366.png";
import regeneratedSubway from "../assets/images/regenerated_image_1781089732903.png";
import regeneratedSun from "../assets/images/regenerated_image_1781089726666.png";
import regeneratedFlower from "../assets/images/regenerated_image_1781089720558.png";
import regeneratedBird from "../assets/images/regenerated_image_1781089736191.png";
import regeneratedCollage from "../assets/images/regenerated_image_1781089692558.png";
import { Ship, Eye, Zap, RefreshCw, Feather, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StageFourProps {
  onSeverConnection: () => void;
  isGlitching: boolean;
  glitchedText: string;
}

interface CollageItem {
  id: string;
  name: string;
  src: string;
  x: string; // Left % position in canvas
  y: string; // Top % position in canvas
  width: string;
  height: string;
  dialogue: string;
  animationClass: string;
}

export default function StageFour({ onSeverConnection, isGlitching, glitchedText }: StageFourProps) {
  const [subPhase, setSubPhase] = useState<"scratch" | "exhibition">("scratch");
  const [revealedPercent, setRevealedPercent] = useState(0);
  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);
  
  // Scratchcard canvas elements
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);

  // Klein Blue Particle Canvas elements
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<any[]>([]);
  const mouseCoords = useRef({ x: 0, y: 0 });

  // Collage components and coordinates matching the original design blueprint grid
  const COLLAGE_ITEMS: CollageItem[] = [
    {
      id: "eye",
      name: "黑白巨眼 (Cosmic Eye)",
      src: regeneratedEye,
      x: "42%",
      y: "12%",
      width: "20rem",
      height: "14rem",
      animationClass: "animate-pulse duration-[4000ms]",
      dialogue: "“最高观测者。它在深渊的天空上俯瞰一切。不要和它对视。任何被它彻底看清的人，其存在于现实世界里的全部家庭、履历和痕迹，都会被系统无声地‘擦除’。”"
    },
    {
      id: "goat",
      name: "黑白山羊 (Black Goat)",
      src: regeneratedGoat,
      x: "15%",
      y: "52%",
      width: "12rem",
      height: "12rem",
      animationClass: "animate-bounce duration-[6000ms]",
      dialogue: "“它是机构与深渊达成契约的化身。它不吃普通的草，它唯一的食粮是长在变异大楼管道里的百合花结晶。只有满足它，四号线的暴动才会暂时平息，现实的江城市才能在A面继续苟延残喘。”"
    },
    {
      id: "pedestrians",
      name: "蓝色行人 (Blue Walkers)",
      src: regeneratedPedestrians,
      x: "72%",
      y: "62%",
      width: "11rem",
      height: "11rem",
      animationClass: "animate-pulse duration-[3000ms]",
      dialogue: "“他们是第一批迷失在4号线高架桥下的年轻夫妻。他们没有回头，因为高架桥下的道路已被重叠的变异空间锁死。如果你能看到他们，请记住这并非幻觉。”"
    },
    {
      id: "sun",
      name: "触角太阳 (Mandible Sun)",
      src: regeneratedSun,
      x: "78%",
      y: "16%",
      width: "12rem",
      height: "12rem",
      animationClass: "animate-spin duration-[24000ms]",
      dialogue: "“带着触角，它从不升起，也从不落下。它是这个异常空间的时间锚点，把我们永远锁在深夜11点44分。这就是为什么4号线的末班车永远没有终点站。”"
    },
    {
      id: "subway",
      name: "无脸人群 (Faceless Commuters)",
      src: regeneratedSubway,
      x: "54%",
      y: "58%",
      width: "10rem",
      height: "10rem",
      animationClass: "animate-pulse duration-[5000ms]",
      dialogue: "“他们是无数个和你一样，在深夜加班后浑浑噩噩坐上轻轨的普通白领。因为在问卷中表现出了对异常的感知，他们的五官被空间强行剥离、溶解。他们没有思想，每天只能机械地拿着发散蓝光的手机，坐着无尽的列车。”"
    },
    {
      id: "flower",
      name: "黄色百合花 (Yellow Lily)",
      src: regeneratedFlower,
      x: "28%",
      y: "71%",
      width: "10rem",
      height: "10rem",
      animationClass: "animate-bounce duration-[4500ms]",
      dialogue: "“柠檬黄色的百合花。它是空间扭曲和污染的高度晶化产物。虽然它散发着剧毒与认知偏差，但它也是唯一能满足契约山羊饥渴的养料。它是我们在深渊边缘与异象维稳博弈的危险筹码。”"
    },
    {
      id: "bird",
      name: "黑白飞鸟 (Free swift)",
      src: regeneratedBird,
      x: "12%",
      y: "18%",
      width: "9rem",
      height: "9rem",
      animationClass: "animate-pulse duration-[2000ms]",
      dialogue: "“这是一只飞越重叠高架的飞鸟……也是我灵魂中未被江城市轨道综合维稳系统全盘重置格式化的最后理性碎片。如果你能看到它，说明属于测绘师张伟在414号线的全部抗争经历已经在你的脑海中完成了锚定。”"
    }
  ];

  // Initialize and redraw scratch canvas
  useEffect(() => {
    if (subPhase === "scratch" && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Draw Scratch Background (e.g. solid charcoal gray simulating the ink)
        ctx.fillStyle = "#111115";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Render ink lines to represent item_ink splatter
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 12;
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
          ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
          ctx.stroke();
        }

        // Add instructions text in gray
        ctx.fillStyle = "#ff4444";
        ctx.font = "italic 11px monospace";
        ctx.textAlign = "center";
        ctx.fillText("⚠️ CENSORSHIP_INK / 按住鼠标左键在此涂抹擦除", canvas.width / 2, canvas.height / 2 - 10);
        ctx.fillText("SCRATCH TO REVISIONS OF ZHANG WEI", canvas.width / 2, canvas.height / 2 + 10);
      }
    }
  }, [subPhase]);

  // Scratch Drawing Handlers
  const handleStartDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDrawing.current = true;
    scratch(e.clientX, e.clientY);
  };

  const handleDrawMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    scratch(e.clientX, e.clientY);
  };

  const handleStopDraw = () => {
    isDrawing.current = false;
    calculateScratchPercent();
  };

  // Touch triggers
  const handleTouchStartDraw = (e: React.TouchEvent<HTMLCanvasElement>) => {
    isDrawing.current = true;
    if (e.touches[0]) scratch(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchMoveDraw = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    if (e.touches[0]) scratch(e.touches[0].clientX, e.touches[0].clientY);
  };

  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const calculateScratchPercent = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imgData.data;
        let cleared = 0;
        // Check structural density
        for (let i = 3; i < pixels.length; i += 4) {
          if (pixels[i] === 0) cleared++;
        }
        const pct = Math.round((cleared / (pixels.length / 4)) * 100);
        setRevealedPercent(pct);

        if (pct > 60) {
          // Melt scratch layer
          setTimeout(() => {
            setSubPhase("exhibition");
          }, 300);
        }
      }
    }
  };

  // Klein Blue space particle renderer loop
  useEffect(() => {
    if (subPhase === "exhibition" && particleCanvasRef.current) {
      const canvas = particleCanvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      let animFrameId: number;

      // Mouse emits
      const handleMouseMoveGlobal = (e: MouseEvent) => {
        mouseCoords.current = { x: e.clientX, y: e.clientY };
        
        // Spawn particles
        if (Math.random() < 0.4) {
          particles.current.push({
            id: Math.random(),
            x: e.clientX,
            y: e.clientY,
            size: Math.random() * 6 + 2,
            targetSize: Math.random() * 12 + 6,
            opacity: 0.8,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5,
            growth: 0.2
          });
        }
      };
      
      window.addEventListener("mousemove", handleMouseMoveGlobal);

      const renderLoop = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update particles
        particles.current.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;
          
          if (p.size < p.targetSize) {
            p.size += p.growth;
          } else {
            p.opacity -= 0.015;
          }

          // Render beautiful Klein Blue gradient circles
          ctx.beginPath();
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          // Pure Klein blue pigment: RGB #002FA7
          grad.addColorStop(0, `rgba(0, 47, 167, ${p.opacity})`);
          grad.addColorStop(0.5, `rgba(30, 144, 255, ${p.opacity * 0.5})`);
          grad.addColorStop(1, `rgba(0, 47, 167, 0)`);
          
          ctx.fillStyle = grad;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });

        // Retain particles within opacity bound
        particles.current = particles.current.filter(p => p.opacity > 0);

        animFrameId = requestAnimationFrame(renderLoop);
      };

      renderLoop();

      return () => {
        window.removeEventListener("resize", resizeCanvas);
        window.removeEventListener("mousemove", handleMouseMoveGlobal);
        cancelAnimationFrame(animFrameId);
      };
    }
  }, [subPhase]);

  const handleAssetClick = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (focusedItemId === itemId) {
      setFocusedItemId(null);
    } else {
      setFocusedItemId(itemId);
    }
  };

  const handleGlobalClick = () => {
    if (focusedItemId !== null) {
      setFocusedItemId(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col items-center justify-center relative overflow-hidden select-none">
      
      {/* Visual static background overlay */}
      <div className="absolute inset-0 bg-[#000000] z-0"></div>

      {subPhase === "scratch" && (
        <div className="w-full max-w-xl mx-auto p-4 flex flex-col items-center justify-center z-10 text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold font-serif text-violet-400">
              {isGlitching ? glitchedText : "【留言板数据脱敏擦除装置】"}
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed font-serif max-w-md">
              该板块目前被江城市综合规划系统用高饱和度的黑色墨层（item_ink.png）盖住。请按住左键来回刮除涂刷，找寻藏于其中的反向观测契合源。
            </p>
          </div>

          <div className="relative w-[300px] h-[300px] bg-neutral-900 border border-violet-950 flex items-center justify-center rounded overflow-hidden shadow-2xl">
            {/* Hidden bird underneath */}
            <div className="absolute inset-0 flex items-center justify-center bg-[#07070a] p-10">
              <img
                src={regeneratedBird}
                alt="item_bird.png"
                className="w-44 h-44 png-protected animate-bounce"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Ink scratch overlay */}
            <canvas
              ref={canvasRef}
              width={300}
              height={300}
              onMouseDown={handleStartDraw}
              onMouseMove={handleDrawMove}
              onMouseUp={handleStopDraw}
              onMouseLeave={handleStopDraw}
              onTouchStart={handleTouchStartDraw}
              onTouchMove={handleTouchMoveDraw}
              onTouchEnd={handleStopDraw}
              className="absolute inset-0 cursor-crosshair z-20"
            />
          </div>

          {revealedPercent > 0 && (
            <div className="font-mono text-xs text-violet-500">
              系统格式化破损解除率: <span className="text-violet-300 font-bold">{revealedPercent}%</span> / 60%
            </div>
          )}
        </div>
      )}

      {/* FULL EXHIBITION OF CRITICAL BLUE PRINT */}
      {subPhase === "exhibition" && (
        <div
          onClick={handleGlobalClick}
          className="w-screen h-screen relative flex items-center justify-center overflow-hidden z-10 transition-all duration-700"
        >
          {/* Particles canvas */}
          <canvas
            ref={particleCanvasRef}
            className="absolute inset-0 pointer-events-none z-10"
          />

          {/* Core environment collage background blueprint (bg_collage.png) */}
          <div
            className={`absolute inset-0 transition-all duration-700 select-none pointer-events-none z-0 ${
              focusedItemId !== null ? "filter blur-[8px] opacity-20" : "opacity-100"
            }`}
          >
            <img
              src={regeneratedCollage}
              alt="bg_collage.png"
              className="w-full h-full object-cover png-protected"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Interactive placed components on standard coordinates */}
          {COLLAGE_ITEMS.map((item) => {
            const isSelfFocused = focusedItemId === item.id;
            const isAnyFocused = focusedItemId !== null;

            return (
              <div
                key={item.id}
                id={`collage-item-${item.id}`}
                onClick={(e) => handleAssetClick(item.id, e)}
                style={{
                  position: "absolute",
                  left: isSelfFocused ? "50%" : item.x,
                  top: isSelfFocused ? "35%" : item.y,
                  transform: isSelfFocused ? "translate(-50%, -50%) scale(1.6)" : "none",
                  width: item.width,
                  height: item.height,
                  zIndex: isSelfFocused ? 50 : 20,
                  transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
                className={`flex items-center justify-center cursor-pointer ${
                  !isSelfFocused && isAnyFocused ? "opacity-15 pointer-events-none filter blur-[2px]" : "opacity-100"
                } ${!isSelfFocused ? item.animationClass : "klein-blue-glow animate-none"}`}
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className="w-full h-full png-protected hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]"
                  referrerPolicy="no-referrer"
                />
              </div>
            );
          })}

          {/* Ambient world instructions */}
          <div className="absolute top-6 left-6 font-mono text-left space-y-1 opacity-60 pointer-events-none select-none text-[10px] tracking-wide text-gray-500">
            <div>EXHIBITION: OBSERVATIONS_ZHANG_WEI_UNBOUND</div>
            <div>COORDS_SURF: STABLE_VOID_A</div>
            <div>STATUS: UNRESTRICTED_ACCESS</div>
            <div>[点击画布中任意浮游组件，展开张伟的最后记录]</div>
          </div>

          {/* Cinematic Dark Dialogue Card (黑暗独白框现形) */}
          <AnimatePresence>
            {focusedItemId !== null && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl bg-[#030304]/90 border border-neutral-800 p-6 md:p-8 rounded shadow-2xl z-50 text-center font-serif flex flex-col items-center justify-center space-y-3"
              >
                <div className="bg-neutral-900 border border-blue-900 px-3 py-1 rounded text-[10px] font-mono tracking-widest text-blue-400 uppercase">
                  {COLLAGE_ITEMS.find((c) => c.id === focusedItemId)?.name}
                </div>
                <p className="text-gray-100 text-sm md:text-base leading-relaxed tracking-widest text-[#f5f5f5] select-text">
                  {COLLAGE_ITEMS.find((c) => c.id === focusedItemId)?.dialogue}
                </p>
                <span className="text-[10px] font-mono text-gray-600 animate-pulse pt-2 select-none">
                  [点击任意空白区域退回画布观测]
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ultimate Loop Sever block */}
          <div className="absolute bottom-6 right-6 z-40">
            <button
              onClick={onSeverConnection}
              id="btn-sever-connection"
              className="text-[10px] md:text-xs font-serif text-gray-600 hover:text-red-500 hover:underline transition-colors duration-200 cursor-pointer flex items-center gap-1 opacity-40 hover:opacity-100"
            >
              <LogOut className="w-3 h-3 text-red-900" />
              <span>本次观测已在现实世界锚定。点击此处断开连接。</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
