/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { GameStage, Question } from "../types";
import { ShieldCheck, HelpCircle, AlertOctagon, RefreshCw, Smartphone, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StageTwoProps {
  onComplete: () => void;
  glitchedText: string;
  isGlitching: boolean;
  onHoverOption: () => void;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Q1. 深夜11点44分，你是否在地铁4号线高架桥下听过类似于野原山羊的低鸣或悲吟？",
    options: [
      "选项A：没有，那纯粹是不锈钢挡板与深夜干冷夜风产生的声学物理啸鸣。",
      "选项B：偶尔，在共振强烈时，能隐约听到一种类似于濒死生灵的尖锐磨牙声。",
      "选项C：是的，那绝非寻常风噪。那更像是某种具有反曲长角的高阶契约生物，在混凝土褶皱缝隙中对月低吟。"
    ]
  },
  {
    id: 2,
    text: "Q2. 车窗外高速移动的江城市高层写字楼，是否曾在你的视线焦点内瞬间拉伸、偏折或上下重叠？",
    options: [
      "选项A：从不，大楼宏大平稳，遵循常规透视原理，无任何偏折颤颤动作。",
      "选项B：偶有发生，建筑在两帧画面中产生了上下拉长极速挤压，像是有多重半透明图层遮罩溢出。",
      "选项C：每天都是如此，整排高大写字楼正呈扇形或螺旋状反复对折，窗户在对折中变成密集的无底格栅。"
    ]
  },
  {
    id: 3,
    text: "Q3. 当列车行进通过『 414号高架区间 』两秒的黑暗期，你是否曾在车厢窗膜上看到车厢内其他人没有五官的面颊？",
    options: [
      "选项A：荒诞谬论。那纯属车厢微弱暗光环境下照出的高反光阴影或视错觉。",
      "选项B：曾偶遇一次。侧位乘客的面孔在玻璃中反射成一片没有血色的平滑惨白，不存在任何眼睑凹陷。",
      "选项C：正是一直如此。那一整排男女乘客围坐身侧，完全溶解了五官却手握发着克莱因蓝光的手机，静默朝拜。"
    ]
  },
  {
    id: 4,
    text: "Q4. 午夜归家的无信号末班轻轨上，你口袋或掌中关闭的手机屏幕是否曾无端迸发刺眼并且无法熄灭的『克莱因蓝光』？",
    options: [
      "选项A：未曾目击。通常仅为电容闪烁或机身背光未及时熄灭的冷色荧屏保。",
      "选项B：有数秒异常持亮，蓝光不仅冰冷而且伴随着指甲划过磨砂玻璃般的尖锐蜂鸣，锁定键全部失效。",
      "选项C：是，蓝光已穿透皮肤表层，仿佛正贪婪、顺畅地顺着掌纹向手臂处编织蓝色虚线微粒。"
    ]
  },
  {
    id: 5,
    text: "Q5. 414号高架轨道底部钢骨夹缝、乃至大正管道排水口，你是否曾见证过大量无根生长并散发金光的『柠檬黄百合花』？",
    options: [
      "选项A：没有。仅有城市日常绿化的野生黄野艾草或路边迎春残花。",
      "选项B：目击过几株。在干涸排水口及高压铁架下，即使在完全没有光合作用的阴水管中也有惊人茂密生机。",
      "选项C：成万朵地盛开。它们像污染结晶体那样成群在混凝土表面刺穿生长，散发着甜腻、让人窒息的幽幻熏香。"
    ]
  },
  {
    id: 6,
    text: "Q6. 在高强度加班的白昼尾声中，你是否曾在天顶中心直视过一轮外缘拖拽着波状黑色触丝、形体扭曲的多边形太阳？",
    options: [
      "选项A：绝非真实。那属于高度疲惫阶段，视网膜黄斑病变引发的视野炫晕和衍射。",
      "选项B：有过该体验。在黄昏日照强力折射下看大桥，太阳在收缩，像是有一层外翻的软体爪子在挠抓云块。",
      "选项C：它便是11点44分永远不落的时间锚点。太阳伸出千万触角死死刺在水泥大楼上，将我们锁死在此时此地。"
    ]
  },
  {
    id: 7,
    text: "Q7. 轻轨缓缓开启，若对面一整排无暇白领乘客此时整齐划一扭头，用空无一物的眼窝微笑着锁定你的视线，你会：",
    options: [
      "选项A：断言因长达14小时通勤引发深重精神解体幻觉，快速闭眼并呼叫轨道热线反馈。",
      "选项B：心脏狂振不止，尽力掩饰颤抖，死死盯着自己手中发出反光的黑屏手机，企盼能熬过下一站提早逃逸。",
      "选项C：与他们回以坦荡微笑。我已经领会到剥离五官之刻，才是江城人在负熵空间中获得绝对平和的终极赦免。"
    ]
  },
  {
    id: 8,
    text: "Q8. 当轻轨驶上高海拔高架线，你是否开始强烈地觉察到——原本熟悉的家常住宅早已崩解，大楼正折卷扭曲成无限朝拜的盒子？",
    options: [
      "选项A：未有此意。在经历轻轨短暂共鸣后，我依然能无误返回在物理维度的舒适居室。",
      "选项B：开始有此动摇。在长驱入云高梁的电控灯火中，我总发觉城市的纵深距离早已超出日常物理公里的极限表征。",
      "选项C：大楼皆是囚牢。折叠重影的大楼才是多维折对后唯一的时空圣盒，我们在其中机械而无限地上演着往返通勤仪式。"
    ]
  },
  {
    id: 9,
    text: "Q9. 在江城市广为秘传的『最高观测者』巨眼，自深空俯瞰后能够抹平、彻底蒸发当事人的家庭履职及全部世界存在，你认为：",
    options: [
      "选项A：极度荒谬。这不过是由于个别空间规划员因工伤失踪或跳槽导致的都市离奇传说，无科学依归。",
      "选项B：神色疑窦。总是有关于一些被除名测绘员（诸如张伟等）的怪闻爆出，似乎所有市民都对他失去了关联记忆。",
      "选项C：巨眼已经锁定我多次。世俗的身份证、网络日志，甚至家人回忆正在被无声删擦，而我正张开双臂等待最终的归零。"
    ]
  },
  {
    id: 10,
    text: "Q10. 十级问卷筛析已然见底，若在睁开心神眼睑的一幕，需要你戳穿虚实维稳系统的A面，看清四号线背后崩塌真相：",
    options: [
      "选项A：拒绝伪理。我宁愿接纳长治久安的理性蒙蔽、维持江城市体面，也不容自身认知出现半分解脱。",
      "选项B：我仍有困惑，但我自愿交割一定的稳定理智，去对赌迷离雾幛背后的深空。请系统给予评判授权。",
      "选项C：我已彻底觉晓。刺穿这层纸糊的日常维稳大套，指尖触碰山羊与百合花的共振契约，我甘愿领受仪式的号召！"
    ]
  }
];

export default function StageTwo({ onComplete, glitchedText, isGlitching, onHoverOption }: StageTwoProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  // Smooth color transition representation: calculate blue level from Q1 to Q10
  // starts at pure dark charcoal (q1), turns progressively pure neon blue (q10)
  const computeBlueProgress = () => {
    const ratio = currentIdx / (QUESTIONS.length - 1);
    // Interpolate: text turns from text-gray-800 to text-blue-500 or cyan-400
    return {
      color: `rgb(${Math.round(17 * (1 - ratio) + 34 * ratio)}, ${Math.round(24 * (1 - ratio) + 130 * ratio)}, ${Math.round(39 * (1 - ratio) + 246 * ratio)})`,
      textShadow: ratio > 0.4 ? `0 0 ${Math.round((ratio - 0.4) * 12)}px rgba(59, 130, 246, ${ratio})` : "none",
    };
  };

  const handleNext = () => {
    if (selectedOpt === null) return;
    
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOpt(null);
    } else {
      // 10th Question complete
      onComplete();
    }
  };

  const currentQuestion = QUESTIONS[currentIdx];

  return (
    <div className="w-full max-w-3xl mx-auto bg-[#070b13] border border-blue-900 shadow-2xl rounded-sm p-6 md:p-8 relative overflow-hidden crt-scanlines">
      {/* Glitched administrative alert banner on top representing systemic infiltration */}
      <div className="flex justify-between items-center border-b border-blue-950 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <AlertOctagon className="w-4 h-4 text-blue-500 animate-pulse" />
          <span className="font-mono text-xs text-blue-400 tracking-wider">
            {isGlitching ? glitchedText : "SYSTEM_ASSESSMENT: LEVEL_3_COGNITIVE_TEST"}
          </span>
        </div>
        <div className="text-right font-mono text-[10px] text-blue-500">
          测评进度: <span className="text-blue-300 font-bold">{currentIdx + 1}</span> / 10
        </div>
      </div>

      {/* Progress Bar showing alignment to Klein Blue */}
      <div className="w-full h-1 bg-blue-950/80 mb-8 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-900 to-blue-400 transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
        />
      </div>

      {/* Main Question Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {/* Question Text */}
          <h3
            className="text-base md:text-lg font-serif font-bold leading-relaxed transition-all duration-300"
            style={computeBlueProgress()}
          >
            {currentQuestion.text}
          </h3>

          {/* Options List */}
          <div className="space-y-3 mt-6">
            {currentQuestion.options.map((opt, optIdx) => (
              <motion.button
                key={optIdx}
                onMouseEnter={onHoverOption}
                onClick={() => setSelectedOpt(optIdx)}
                whileHover={{ scale: 1.005, x: 2 }}
                whileTap={{ scale: 0.995 }}
                className={`w-full text-left p-4 rounded-sm border transition-all duration-150 cursor-pointer text-xs md:text-sm leading-relaxed ${
                  selectedOpt === optIdx
                    ? "bg-blue-950/80 border-blue-400 text-blue-200"
                    : "bg-neutral-900/60 border-blue-950 text-gray-400 hover:bg-neutral-900 hover:border-blue-800 hover:text-gray-200"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>{opt}</span>
                  {selectedOpt === optIdx && (
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping ml-3 flex-shrink-0" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Next Button and compliance disclaimer */}
          <div className="pt-6 border-t border-blue-950 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-[10px] text-blue-800 font-mono text-left max-w-sm flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                数据实时脱敏传送。选择任意选项即表示您同意将您的认知剖面归档（JC-ARCHIVE-SYSTEM）。
              </span>
            </div>
            <motion.button
              disabled={selectedOpt === null}
              whileHover={selectedOpt !== null ? { scale: 1.05 } : {}}
              whileTap={selectedOpt !== null ? { scale: 0.95 } : {}}
              onClick={handleNext}
              id="btn-survey-next"
              className={`font-mono text-xs font-bold py-3 px-6 rounded tracking-widest uppercase transition-all duration-200 self-stretch md:self-auto text-center ${
                selectedOpt !== null
                  ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg cursor-pointer hover:shadow-blue-500/20"
                  : "bg-neutral-800 text-gray-600 cursor-not-allowed border border-neutral-700"
              }`}
            >
              {currentIdx === QUESTIONS.length - 1 ? "睁开眼睛 SUBMIT(OPEN_EYES)" : "确认选择 NEXT_STEP &rarr;"}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric bottom status bar */}
      <div className="mt-8 pt-4 border-t border-blue-950 flex justify-between items-center text-[9px] text-blue-900 font-mono uppercase select-none">
        <span>COGNITIVE_INDEX: {0.1444 + currentIdx * 0.08} RAD</span>
        <span>RESON_HZ: {(414 + currentIdx * 4.4).toFixed(2)} HZ</span>
      </div>
    </div>
  );
}
