/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useRef, useEffect } from "react";
import { GameStage } from "../types";
import { ASSETS } from "../assets";
import regeneratedLily from "../assets/images/regenerated_image_1781089025978.png";
import regeneratedGoat from "../assets/images/regenerated_image_1781089029474.png";
import regeneratedEye from "../assets/images/regenerated_image_1781089033627.jpg";
import commuterRing from "../assets/images/regenerated_image_1781089226177.png";
import commuterEye from "../assets/images/regenerated_image_1781089470572.png";
import commuter4 from "../assets/images/regenerated_image_1781089233891.png";
import commuter2 from "../assets/images/regenerated_image_1781089236572.png";
import commuter5 from "../assets/images/regenerated_image_1781089239859.png";
import commuter1 from "../assets/images/regenerated_image_1781089243935.png";
import commuter3 from "../assets/images/regenerated_image_1781089247692.png";
import { AlertCircle, FileImage, ShieldAlert, CheckCircle, ClipboardList, Send, Landmark } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StageThreeProps {
  onUnlockGallery: () => void;
  triggerGlobalFlicker: (intensity: number) => void;
  isGlitching: boolean;
  glitchedText: string;
}

interface Commuter {
  id: number;
  x: number; // Percent x from center
  y: number; // Percent y from center
  initialX: number;
  initialY: number;
  isDelivered: boolean;
}

const getCommuterImage = (id: number) => {
  switch (id) {
    case 1: return commuter1;
    case 2: return commuter2;
    case 3: return commuter3;
    case 4: return commuter4;
    case 5: return commuter5;
    default: return ASSETS.item_subway;
  }
};

export default function StageThree({ onUnlockGallery, triggerGlobalFlicker, isGlitching, glitchedText }: StageThreeProps) {
  const [subPhase, setSubPhase] = useState<"letters" | "feedGoat" | "faceTransit" | "transitCleared">("letters");
  const [activeLetter, setActiveLetter] = useState<number>(0);
  const [meltText, setMeltText] = useState(false);
  const [meltTextStep, setMeltTextStep] = useState(0);

  // Substage 1: Feeding Goat states
  const [lilyPos, setLilyPos] = useState({ x: 0, y: 0 });
  const [isDraggingLily, setIsDraggingLily] = useState(false);
  const [lilyConsumed, setLilyConsumed] = useState(false);
  const [eyeBlinking, setEyeBlinking] = useState(false);
  const lilyRef = useRef<HTMLDivElement>(null);
  const goatRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Substage 2: Faceless Transit states
  const yellowRingRef = useRef<HTMLDivElement>(null);
  const [commuters, setCommuters] = useState<Commuter[]>([
    { id: 1, x: 45, y: 35, initialX: 45, initialY: 35, isDelivered: false },
    { id: 2, x: 55, y: 32, initialX: 55, initialY: 32, isDelivered: false },
    { id: 3, x: 38, y: 48, initialX: 38, initialY: 48, isDelivered: false },
    { id: 4, x: 62, y: 46, initialX: 62, initialY: 46, isDelivered: false },
    { id: 5, x: 50, y: 22, initialX: 50, initialY: 22, isDelivered: false },
  ]);
  const [activeDragCommuter, setActiveDragCommuter] = useState<number | null>(null);
  const [commuterPositions, setCommuterPositions] = useState<{ [key: number]: { x: number; y: number } }>({});

  // Corrupted strings for dissolving texts
  const GARBAGE_CHARS = "§Øℵ✟☠▞░█☠☢☣⚙⚡☄⚛⚜✥ψ";

  useEffect(() => {
    // Generate randomized initial positions once container loads
    if (subPhase === "letters" && meltText) {
      const interval = setInterval(() => {
        setMeltTextStep((prev) => {
          if (prev >= 6) {
            clearInterval(interval);
            setTimeout(() => {
              setSubPhase("feedGoat");
              triggerGlobalFlicker(3);
            }, 1000);
            return prev;
          }
          return prev + 1;
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [meltText]);

  // Meldown conversion helper
  const renderMeltedText = (originalText: string, step: number) => {
    if (step === 0) return originalText;
    const words = originalText.split("");
    const result = words.map((char) => {
      if (char === " " || char === "\n") return char;
      const threshold = step / 6; // progress
      if (Math.random() < threshold) {
        return GARBAGE_CHARS[Math.floor(Math.random() * GARBAGE_CHARS.length)];
      }
      return char;
    });
    return result.join("");
  };

  // Drag feeding logic
  const handleMouseDownLily = (e: React.MouseEvent) => {
    if (lilyConsumed) return;
    setIsDraggingLily(true);
    e.preventDefault();
  };

  const handleTouchStartLily = (e: React.TouchEvent) => {
    if (lilyConsumed) return;
    setIsDraggingLily(true);
  };

  // Mouse move over feeding container
  const handleMouseMoveContainer = (e: React.MouseEvent) => {
    if (isDraggingLily && containerRef.current && lilyRef.current && goatRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;
      updateLilyPosition(clientX, clientY, rect);
    }
  };

  const handleTouchMoveContainer = (e: React.TouchEvent) => {
    if (isDraggingLily && containerRef.current && lilyRef.current && goatRef.current && e.touches[0]) {
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;
      updateLilyPosition(clientX, clientY, rect);
    }
  };

  const updateLilyPosition = (clientX: number, clientY: number, rect: DOMRect) => {
    const x = clientX - rect.left - 40; // centered offset
    const y = clientY - rect.top - 40;
    setLilyPos({ x, y });

    // Collison check with goat mouth (centered around middle bottom)
    const goatElement = goatRef.current;
    if (goatElement) {
      const goatRect = goatElement.getBoundingClientRect();
      const lilyDistanceX = Math.abs(clientX - (goatRect.left + goatRect.width / 2));
      const lilyDistanceY = Math.abs(clientY - (goatRect.top + goatRect.height * 0.7)); // goat mouth is low

      if (lilyDistanceX < 45 && lilyDistanceY < 45) {
        // Feasted!
        triggerLilyFeast();
      }
    }
  };

  const triggerLilyFeast = () => {
    setIsDraggingLily(false);
    setLilyConsumed(true);
    setEyeBlinking(true);
    // Flickers
    triggerGlobalFlicker(10);
    setTimeout(() => {
      setEyeBlinking(false);
      // Proceed to calibration transit subphase
      setSubPhase("faceTransit");
    }, 1500);
  };

  const endDragLily = () => {
    setIsDraggingLily(false);
  };

  // Calibration transit dragging logic
  const handleMouseDownCommuter = (id: number, e: React.MouseEvent) => {
    setActiveDragCommuter(id);
    e.preventDefault();
  };

  const handleTouchStartCommuter = (id: number, e: React.TouchEvent) => {
    setActiveDragCommuter(id);
  };

  const handleMouseMoveTransit = (e: React.MouseEvent) => {
    if (activeDragCommuter !== null && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;
      processCommuterMove(activeDragCommuter, clientX, clientY, rect);
    }
  };

  const handleTouchMoveTransit = (e: React.TouchEvent) => {
    if (activeDragCommuter !== null && containerRef.current && e.touches[0]) {
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;
      processCommuterMove(activeDragCommuter, clientX, clientY, rect);
    }
  };

  const processCommuterMove = (commuterId: number, clientX: number, clientY: number, rect: DOMRect) => {
    // 1. Check if mouse is inside Yellow Ring boundary
    if (yellowRingRef.current) {
      const ringRect = yellowRingRef.current.getBoundingClientRect();
      const ringCenterX = ringRect.left + ringRect.width / 2;
      const ringCenterY = ringRect.top + ringRect.height / 2;
      
      // Distance from center of Ring to cursor
      const distance = Math.hypot(clientX - ringCenterX, clientY - ringCenterY);
      const ringRadius = ringRect.width / 2;

      // STRICT OUT_OF_BOUNDS AUDITING: cursor must stay inside calibrated radius
      if (distance > ringRadius) {
        // Violently glitched back to parent position and screen flickering
        triggerGlobalFlicker(6);
        resetCommuter(commuterId);
        return;
      }
    }

    // 2. Track commuter drag position relative to container
    const xPct = ((clientX - rect.left) / rect.width) * 100;
    const yPct = ((clientY - rect.top) / rect.height) * 100;

    setCommuters((prev) =>
      prev.map((c) => (c.id === commuterId ? { ...c, x: xPct, y: yPct } : c))
    );

    // 3. Collision check with cable-car receiving platform (at the bottom of grid)
    if (yPct > 78) {
      deliverCommuter(commuterId);
    }
  };

  const resetCommuter = (id: number) => {
    setActiveDragCommuter(null);
    setCommuters((prev) =>
      prev.map((c) => (c.id === id ? { ...c, x: c.initialX, y: c.initialY } : c))
    );
  };

  const deliverCommuter = (id: number) => {
    setActiveDragCommuter(null);
    setCommuters((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isDelivered: true, x: 15 + id * 12, y: 88 } : c))
    );

    // Ripple
    triggerGlobalFlicker(2);

    // Verify if all delivered
    setTimeout(() => {
      setCommuters((latest) => {
        const allDone = latest.every((c) => c.isDelivered);
        if (allDone) {
          setSubPhase("transitCleared");
          // Flash final victory sequence for Phase 3
          triggerGlobalFlicker(5);
        }
        return latest;
      });
    }, 100);
  };

  const handleMouseUpTransit = () => {
    if (activeDragCommuter !== null) {
      resetCommuter(activeDragCommuter);
    }
  };

  // Citizen Complaint Letter Texts
  const COMPLAINTS = [
    {
      author: "市民：张先生 (寻找失联妻子诉求)",
      date: "2026-06-03",
      text: "我的妻子自上周三搭乘地铁4号线高架段归家后即彻底失联。我们翻查了414高架路口的所有录像设备，发现她走入一栋折卷、尚未竣工的灰色大楼暗面，右手捧着一束野生、甚至冒着金粉的黄色百合花，面庞在荧幕中模糊，没有回头……求求有关部门调查！为什么民警和社区都坚称我妻子从未在江城市落户登记过？连结婚证明也成了白纸！"
    },
    {
      author: "匿名市民 (递交巨眼精神申诉)",
      date: "2026-06-08",
      text: "每到深夜，当高架桥的铁轨共振极其颠簸颤动、414列车啸叫达到顶点时，我就看到城市低空层层折叠的云团裂开，垂挂下一只高耸宏伟的黑白巨眼，直勾勾照射审视我的窗口！周围的人都说我精神错乱、要求我进行心理测评，可我发现我的银行卡、户口簿、甚至所有的同事记忆中我的痕迹，都在无缘无故地注销和消退……"
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0a0a0d] border-2 border-red-950 text-gray-200 p-5 md:p-8 rounded-sm shadow-2xl relative select-none">
      
      {/* Heavy Inverted Phase Title Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-red-950 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-mono text-xs tracking-widest animate-pulse">
            <ShieldAlert className="w-4 h-4" />
            <span>CRITICAL_ALERT: COGNITIVE_SPACE_VIOLATION</span>
          </div>
          <h2 className="text-xl font-bold font-serif text-white mt-1">
            {isGlitching ? glitchedText : "江城市空间维稳后台 · 契约阻断仪式终端"}
          </h2>
        </div>
        <div className="font-mono text-xs text-red-600 bg-red-950/20 px-3 py-1 border border-red-900/40 rounded mt-2 md:mt-0 uppercase">
          安全系数: UNSTABLE (0.1444%)
        </div>
      </div>

      {subPhase === "letters" && (
        <div className="space-y-6">
          {/* Instructions */}
          <div className="p-4 bg-red-950/20 border-l-4 border-red-700 text-xs rounded text-gray-300 leading-relaxed font-serif">
            <span className="font-bold text-red-400 block mb-1">【异常警示】江城市市民精神监测端：</span>
            本页已被执行三级视觉高反色脱敏。检测到大量由“4号线褶皱空鸣”诱发之高级伪史记录与认知污染痕迹。请立即核查投诉箱内的市民申报附件，执行反向契约压制，避免城市A面物理崩溃。
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Left selector col */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">市民来件检索</span>
              {COMPLAINTS.map((item, idx) => (
                <button
                  key={idx}
                  id={`btn-complaint-${idx}`}
                  onClick={() => { if (!meltText) setActiveLetter(idx); }}
                  className={`w-full text-left p-3.5 border transition-all cursor-pointer rounded-sm ${
                    activeLetter === idx
                      ? "bg-red-950/50 border-red-600 text-white font-bold"
                      : "bg-neutral-900/60 border-neutral-800 text-gray-400 hover:bg-neutral-900"
                  }`}
                >
                  <div className="font-serif text-xs mb-1 truncate">{item.author}</div>
                  <div className="text-[10px] text-gray-500 font-mono flex items-center justify-between">
                    <span>{item.date}</span>
                    <span className="text-red-500 text-[9px] font-bold">● 待脱敏</span>
                  </div>
                </button>
              ))}
              
              {/* Attachment Triger */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMeltText(true)}
                id="btn-trigger-attachment"
                className="w-full bg-red-700 hover:bg-red-600 text-white p-4 rounded font-serif text-xs font-black shadow flex items-center justify-center gap-2 cursor-pointer border-b-2 border-red-900 mt-6"
              >
                <FileImage className="w-4 h-4 animate-bounce" />
                <span>点击附件: 截图_414.jpg (RITUAL)</span>
              </motion.button>
            </div>

            {/* Right text container */}
            <div className="md:col-span-2 border border-red-950 bg-neutral-950/80 p-5 rounded relative overflow-hidden min-h-[250px]">
              <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] font-mono text-gray-600 select-none">
                <ClipboardList className="w-3 h-3" />
                <span>DOSSIER: #00{activeLetter + 1}</span>
              </div>
              
              <div className="space-y-4">
                <div className="border-b border-red-950/80 pb-2">
                  <h4 className="text-red-400 font-bold font-serif text-sm">{COMPLAINTS[activeLetter].author}</h4>
                  <span className="text-gray-500 text-[10px] font-mono">报告日期: {COMPLAINTS[activeLetter].date}</span>
                </div>
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-serif tracking-wide select-text">
                  {renderMeltedText(COMPLAINTS[activeLetter].text, meltTextStep)}
                </p>
              </div>

              {meltText && (
                <div className="absolute inset-0 bg-red-950/10 flex items-center justify-center font-mono text-xs text-red-500 font-black animate-pulse bg-blend-multiply border-2 border-red-600">
                  ⚠️ 空间震颤：文本正在高频重组合成为空间乱码...
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Substage 1: Feeding the Goat with Lily */}
      {subPhase === "feedGoat" && (
        <div className="space-y-6">
          <div className="bg-red-950/30 p-3 rounded border border-red-900 text-xs text-center font-serif text-red-300">
            ⚠️ {isGlitching ? glitchedText : "检测到空间暴动极值！请用鼠标将 [柠檬黄百合花] 拖入 [山羊] 的口中，对冲负熵阻断巨眼视线！"}
          </div>

          <div
            ref={containerRef}
            onMouseMove={handleMouseMoveContainer}
            onTouchMove={handleTouchMoveContainer}
            onMouseUp={endDragLily}
            onTouchEnd={endDragLily}
            className="w-full h-[400px] border border-red-950 bg-[#040406] rounded-sm relative overflow-hidden"
          >
            {/* Grayscale Giant Eye in background fading in */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30 select-none pointer-events-none">
              <img
                src={regeneratedEye}
                alt="item_eye.png"
                id="bg-interactive-eye"
                className="w-[280px] h-[280px] max-w-full max-h-full png-protected transition-all duration-300"
                style={{
                  filter: eyeBlinking ? "scaleY(0.01) blur(4px)" : "none"
                }}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Black Goat in Center */}
            <div
              ref={goatRef}
              id="element-goat-receiver"
              className="absolute left-1/2 bottom-8 -translate-x-1/2 w-44 h-44 select-none pointer-events-none flex flex-col items-center"
            >
              <img
                src={regeneratedGoat}
                alt="item_goat.png"
                className="w-full h-full png-protected"
                referrerPolicy="no-referrer"
              />
              <span className="font-mono text-[9px] text-red-600 bg-black/80 px-2 py-0.5 rounded border border-red-900/50 -mt-2">
                契约之主 (山羊)
              </span>
            </div>

            {/* Draggable Lily flower */}
            {!lilyConsumed ? (
              <div
                ref={lilyRef}
                id="draggable-lily"
                onMouseDown={handleMouseDownLily}
                onTouchStart={handleTouchStartLily}
                style={{
                  position: "absolute",
                  left: isDraggingLily ? `${lilyPos.x}px` : "calc(50% - 110px)",
                  top: isDraggingLily ? `${lilyPos.y}px` : "60px",
                  cursor: isDraggingLily ? "grabbing" : "grab",
                  touchAction: "none"
                }}
                className={`w-20 h-20 active:scale-110 transition-transform ${
                  isDraggingLily ? "" : "animate-bounce"
                }`}
              >
                <img
                  src={regeneratedLily}
                  alt="item_flower.png"
                  className="w-full h-full png-protected pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 font-serif text-[10px] text-yellow-400 bg-black/90 px-1 py-0.5 rounded whitespace-nowrap border border-yellow-600/30 font-bold select-none">
                  🍋 柠檬黄百合
                </span>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 font-serif text-blue-400 font-bold text-center p-6 flex-col gap-2">
                <CheckCircle className="w-12 h-12 text-blue-500 animate-pulse" />
                <p className="text-base text-blue-300">山羊吃下百合结晶，负熵中和完毕。</p>
                <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mt-1">
                  SPACETIME TEMPORARILY SECURED... PREPARING ORBIT CALIBRATION
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Substage 2: Faceless commuter transit inside Yellow Calibration Cricle */}
      {subPhase === "faceTransit" && (
        <div className="space-y-6">
          <div className="bg-yellow-950/40 p-3.5 border border-yellow-800 text-xs text-yellow-300 rounded leading-relaxed font-serif">
            <span className="font-bold text-yellow-500 block mb-0.5">【核心指示：黄圈内平移轨线】</span>
            请在最高观测者（巨眼）视线纠偏范围内，将 5 名无脸居民拖拽并降落至底部【轻轨缆车接收区】。
            <br />
            <b>🔴 高危警示：</b>拖拽时，鼠标指针<b>必须死死锁于黄色虚线圆环（层黄色区域）内部</b>！否则一旦脱轨，行人都将被巨眼立即熔毁擦除，归回原点。
          </div>

          <div
            ref={containerRef}
            onMouseMove={handleMouseMoveTransit}
            onTouchMove={handleTouchMoveTransit}
            onMouseUp={handleMouseUpTransit}
            onTouchEnd={handleMouseUpTransit}
            className="w-full h-[480px] border border-yellow-950 bg-[#020203] relative overflow-hidden rounded"
          >
            {/* Giant Eye tracking above */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 opacity-25 select-none pointer-events-none">
              <img
                src={commuterEye}
                alt="item_eye.png"
                className="w-36 h-24 png-protected"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Central Yellow Guide Circle */}
            <div
              ref={yellowRingRef}
              id="yellow-calibration-ring"
              className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] pointer-events-none select-none flex items-center justify-center"
            >
              <img
                src={commuterRing}
                alt="layer_yellow.png"
                className="w-full h-full png-protected"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Scatter commuters */}
            {commuters.map((c) => (
              <div
                key={c.id}
                id={`commuter-item-${c.id}`}
                onMouseDown={(e) => handleMouseDownCommuter(c.id, e)}
                onTouchStart={(e) => handleTouchStartCommuter(c.id, e)}
                style={{
                  position: "absolute",
                  left: `${c.x}%`,
                  top: `${c.y}%`,
                  transform: "translate(-50%, -50%)",
                  cursor: activeDragCommuter === c.id ? "grabbing" : "grab",
                  touchAction: "none"
                }}
                className={`w-14 h-14 z-50 transition-all ${
                  c.isDelivered ? "pointer-events-none opacity-40 filter saturate-50" : ""
                } ${activeDragCommuter === c.id ? "scale-110" : ""}`}
              >
                <img
                  src={getCommuterImage(c.id)}
                  alt="item_subway.png"
                  className="w-full h-full png-protected pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                {!c.isDelivered && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[8px] bg-neutral-900 border border-blue-500/30 text-blue-300 rounded px-1 scale-90 whitespace-nowrap">
                    未搭载
                  </span>
                )}
              </div>
            ))}

            {/* Cable Car Receiver Platform area */}
            <div
              id="cable-car-platform"
              className="absolute bottom-0 left-0 w-full h-[80px] bg-neutral-950 border-t border-yellow-800 flex flex-col items-center justify-center shadow-inner"
            >
              <div className="absolute top-0 w-full h-0.5 bg-yellow-500/50 animate-pulse"></div>
              <Landmark className="w-5 h-5 text-yellow-600 mb-1" />
              <div className="font-mono text-xs text-yellow-500 tracking-widest font-black uppercase">
                轻轨缆车接收区 / PLATFORM_RECEIVED_GATE
              </div>
              <div className="font-mono text-[9px] text-gray-600">
                目前搭载进度: {commuters.filter((c) => c.isDelivered).length} / 5
              </div>
            </div>
          </div>
        </div>
      )}

      {subPhase === "transitCleared" && (
        <div className="space-y-6 text-center py-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md mx-auto space-y-4"
          >
            <CheckCircle className="w-16 h-16 text-violet-500 mx-auto animate-pulse" />
            <h3 className="text-xl font-bold font-serif text-white">4号线折叠异动暂时解除锚定</h3>
            <p className="text-xs text-gray-400 font-serif leading-relaxed">
              空间共振得到了妥协的维系。在反转色与乱码退守的边缘，您意外夺获了已被擦除规划员<b>“张伟”</b>留下的残留底层写入连接（留言板板块完全开启）。
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onUnlockGallery}
              id="btn-goto-gallery-unbound"
              className="bg-violet-700 hover:bg-violet-600 text-white font-serif text-xs font-bold py-3 px-6 rounded shadow cursor-pointer border-b-2 border-violet-900 w-full tracking-widest uppercase mt-4"
            >
              点击进入【留言板】(RIP_REALITY_GALLERY)
            </motion.button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
