/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GameStage } from "../types";
import { AlertTriangle, ShieldClose, FileText, Lock, Users, HelpCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StageOneProps {
  onStartEvaluation: () => void;
  glitchedText: string;
  isGlitching: boolean;
}

export default function StageOne({ onStartEvaluation, glitchedText, isGlitching }: StageOneProps) {
  const [activeSubTab, setActiveSubTab] = useState<"home" | "news" | "complaintLocked" | "postLocked">("home");
  const [showLockedModal, setShowLockedModal] = useState(false);
  const [lockedModalMessage, setLockedModalMessage] = useState("");

  const handleTabClick = (tab: string) => {
    if (tab === "home") {
      setActiveSubTab("home");
    } else if (tab === "news") {
      setActiveSubTab("news");
    } else if (tab === "board") {
      setLockedModalMessage("系统正在进行深度数据脱敏，维护期间禁止一切非官方观测记录写入。");
      setShowLockedModal(true);
    } else if (tab === "complaints") {
      setLockedModalMessage("根据《江城市都市空间维稳法》第44条规定：市民投递正式截图或附件需先通过【心理测评】获取三级自查认知防污染资质，方可解脱敏查看系统。");
      setShowLockedModal(true);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-[#ffffff] border border-[#d1d5db] shadow-lg rounded-sm overflow-hidden text-sm">
      {/* Red Official Bureau Seal Banner */}
      <div className="bg-[#b91c1c] text-white py-3 px-6 flex items-center justify-between border-b-2 border-[#991b1b]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold tracking-widest text-[#b91c1c] bg-white text-xs select-none">
            江城
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wider font-serif">
              江城市空间规划局 / 交通运输局
            </h1>
            <p className="text-xs text-red-100 font-mono tracking-tight tracking-widest uppercase">
              Municipal Spatial Planning & Transit Administration
            </p>
          </div>
        </div>
        <div className="text-right font-mono text-xs hidden md:block opacity-80">
          <div>维稳档号: JC-ST-4144</div>
          <div>安检等级: 三级(受控)</div>
        </div>
      </div>

      {/* Main Big Government Title */}
      <div className="bg-neutral-50 px-6 py-8 border-b border-[#e5e7eb] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded font-bold font-mono tracking-wider">
            OFFICIAL PORTAL
          </span>
          <h2 className="text-2xl font-black text-gray-900 font-serif leading-tight">
            {isGlitching ? glitchedText : "轻轨沿线居民心理健康与都市空间综合服务网"}
          </h2>
          <p className="text-gray-500 text-xs">
            为引导沿沿线居民树立正确空间认知、科学理解声学共振提供全方位规范化保障。
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStartEvaluation}
          id="btn-goto-survey-hero"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-5 rounded shadow flex items-center gap-2 cursor-pointer transition-all duration-300 self-stretch md:self-auto text-center justify-center font-serif text-sm border-b-2 border-blue-800"
        >
          <span>立即开始 [心理健康自我测评]</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Strict Government Neutral Navigation Navbar */}
      <div className="bg-[#f3f4f6] border-b border-[#e5e7eb] flex flex-wrap justify-between items-center px-4">
        <div className="flex flex-wrap text-gray-800">
          <button
            id="nav-tab-home"
            onClick={() => handleTabClick("home")}
            className={`px-5 py-3.5 font-medium transition-all duration-150 uppercase tracking-wider relative cursor-pointer border-t-2 ${
              activeSubTab === "home"
                ? "bg-white text-blue-600 border-t-blue-600 font-bold border-r border-l border-gray-200"
                : "border-t-transparent hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            首页
          </button>
          <button
            id="nav-tab-news"
            onClick={() => handleTabClick("news")}
            className={`px-5 py-3.5 font-medium transition-all duration-150 uppercase tracking-wider relative cursor-pointer border-t-2 ${
              activeSubTab === "news"
                ? "bg-white text-blue-600 border-t-blue-600 font-bold border-r border-l border-gray-200"
                : "border-t-transparent hover:bg-gray-100"
            }`}
          >
            政务公开 (3)
          </button>
          <button
            id="nav-tab-survey"
            onClick={onStartEvaluation}
            className="px-5 py-3.5 font-medium text-red-700 hover:text-red-900 hover:bg-red-50 border-t-2 border-t-transparent font-bold cursor-pointer"
          >
            心理测评(未测)
          </button>
          <button
            id="nav-tab-complaints"
            onClick={() => handleTabClick("complaints")}
            className="px-5 py-3.5 font-medium hover:bg-gray-100 transition-all cursor-pointer flex items-center gap-1 border-t-2 border-t-transparent"
          >
            <Lock className="w-3.5 h-3.5 text-gray-400" />
            市民投诉箱
          </button>
          <button
            id="nav-tab-board"
            onClick={() => handleTabClick("board")}
            className="px-5 py-3.5 font-medium hover:bg-gray-100 transition-all cursor-pointer flex items-center gap-1 border-t-2 border-t-transparent"
          >
            <Lock className="w-3.5 h-3.5 text-gray-400" />
            留言板
          </button>
        </div>
        <div className="hidden lg:flex items-center gap-2 text-xs text-gray-500 pr-4 font-mono select-none">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>SPACETIME_STABLE: 99.84% (A-Side)</span>
        </div>
      </div>

      {/* Page Body Container */}
      <div className="p-6 md:p-8 min-h-[400px] bg-white">
        {activeSubTab === "home" && (
          <div className="space-y-6">
            {/* Bureau Announcement banner */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-sm flex gap-3 text-amber-950">
              <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-bold font-serif">关于做好414号列车区间噪音“心理调适”的温馨告知</h4>
                <p className="text-xs text-amber-900 leading-relaxed">
                  近期有多位市民反馈深夜搭乘地铁4号线过站时听到“非正常低频率悲鸣”（如类似山羊嗥叫、啸叫等）。经交运专家和心理学研究组联合实地测绘判定：此纯属该高架路段<b>“不锈钢隔音外壳与深夜干冷气流高速共振”</b>产生的声学物理错觉。请各位市民不要过度揣测，坚信客观科学，完成下方心理测评以维持高尚的精神自律。
                </p>
              </div>
            </div>

            {/* Quick Links Bento */}
            <div className="grid md:grid-cols-3 gap-5">
              <div className="border border-gray-200 p-5 rounded hover:border-blue-300 transition-all bg-gray-50/50 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-700">
                    <FileText className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base font-serif">都市空间常态公示</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    提供最新的空间微型褶皱安全指标、道路曲率及日常高架隔离带蓝白黄涂刷规范说明。
                  </p>
                </div>
                <button
                  onClick={() => setActiveSubTab("news")}
                  className="mt-4 text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 cursor-pointer self-start"
                >
                  点击查看政务公开 <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="border border-gray-200 p-5 rounded hover:border-red-300 transition-all bg-gray-50/50 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded bg-red-100 flex items-center justify-center text-red-700">
                    <ShieldClose className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base font-serif">自我心理测评通道</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    10题轻轨深度心理评定。国家推荐标准，协助市民排除干扰，锚定日常精神在低污染象限。
                  </p>
                </div>
                <button
                  onClick={onStartEvaluation}
                  className="mt-4 text-xs text-red-600 hover:text-red-800 font-bold flex items-center gap-1 cursor-pointer self-start"
                >
                  前往自测问卷 <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="border border-gray-200 p-5 rounded hover:border-gray-400 transition-all bg-gray-50/50 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded bg-gray-200 flex items-center justify-center text-gray-700">
                    <Users className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base font-serif">脱敏市民意见反馈</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    收集并梳理关于4号线高沿线大楼在视觉拉伸、时空重组等不实谣传言的理性驳回。
                  </p>
                </div>
                <button
                  onClick={() => handleTabClick("complaints")}
                  className="mt-4 text-xs text-gray-600 hover:text-gray-800 font-bold flex items-center gap-1 cursor-pointer self-start"
                >
                  前往投诉公开页 <Lock className="w-3 h-3 inline text-gray-400" />
                </button>
              </div>
            </div>

            {/* General Policy Guidelines Stiff Text */}
            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 font-mono">
                政策法规 / POLICY REGULATION
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed mb-2">
                依据《江城市防范伪观、错误声响污染管理条例》第三章：任何市民未经准许，严禁在个人社交自媒体上讨论深夜轻轨“两面性”。一经发现有诱导公众视线偏移重合、散播大楼扭曲图层虚造证据者，本局联合有关方面将强制进行“认知恢复校正”。
              </p>
            </div>
          </div>
        )}

        {activeSubTab === "news" && (
          <div className="space-y-6">
            <button
              onClick={() => setActiveSubTab("home")}
              className="text-blue-600 hover:text-blue-800 text-xs font-bold cursor-pointer"
            >
              &larr; 返回首页
            </button>
            <div className="border-b border-[#e5e7eb] pb-3">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded font-mono font-bold">
                政务公开 / 公文指导意见
              </span>
              <h3 className="text-xl font-bold font-serif text-gray-900 mt-2">
                关于对4号线高架桥段“认知偏移”多发区间增设蓝黄隔离带的指导意见
              </h3>
              <p className="text-gray-400 text-xs mt-1">
                发文单位：江城市交通运输局空间维稳与声波干涉组 | 文号: JC-ST-2026-414号
              </p>
            </div>

            <div className="text-gray-800 leading-relaxed space-y-4 font-serif text-sm">
              <p>
                各分局、大队、轨道集团：
              </p>
              <p>
                为确保江城市<b>空间A面（即物理稳定表面）</b>之总体架构安全，近期心理环境监测中心反馈：途经深夜<b>414号高架区间</b>之轻轨列车，因共振频率在深夜干冷气候下的声学极值诱导，导致该处产生小范围<b>‘几何褶皱与大楼图层错落重叠’</b>的伪景观幻象。为防止市民过度目击、产生持续性认知偏差，现提出如下指导意见：
              </p>
              <h4 className="font-bold text-gray-900 border-l-2 border-blue-600 pl-2 font-sans text-xs uppercase tracking-wider mt-4">
                一、 严格校准列车行车频率及窗膜隔离度
              </h4>
              <p className="text-gray-700">
                4号线共振列车（尤指11点44分终车段）须强制外贴多层特制防光及抗蓝光共鸣折射保护材质，严禁车窗由于物理摆幅在空气负熵折叠中产生与外壁大楼的重影拟态。
              </p>
              <h4 className="font-bold text-gray-900 border-l-2 border-blue-600 pl-2 font-sans text-xs uppercase tracking-wider mt-4">
                二、 线上增设双向蓝、黄警示涂层与隔离带
              </h4>
              <p className="text-gray-700">
                于4号高架轨道外立面增设具有强烈阻断反射之双色涂装：上端为克莱因蓝防折射屏蔽块，底端为高浓度柠檬黄（580nm波段）吸波挡板。该波段色彩在微小粒子（例如巨眼视网膜反射率）偏折校准中有重大作用，以此掩盖其下层空间暴涨之百合花管道。
              </p>
              <h4 className="font-bold text-gray-900 border-l-2 border-blue-600 pl-2 font-sans text-xs uppercase tracking-wider mt-4">
                三、 严控并规避非理性意识写入
              </h4>
              <p className="text-gray-750 italic bg-gray-50 p-3 rounded text-xs border border-gray-100 font-mono">
                “凡在轻轨自检测试中未能通过核心十项测评市民，一律剥离或锁定脱敏查看权。该规则已写入后台，严防泄密引起江城市整体视觉锚定的溃散。”
              </p>
            </div>

            <div className="border-t border-[#e5e7eb] pt-4 flex justify-between items-center text-xs text-gray-400">
              <span>印发机构：都市空间综合维稳总办公室</span>
              <span>2026年6月10日</span>
            </div>
          </div>
        )}
      </div>

      {/* Blue Footer */}
      <div className="bg-[#1e3a8a] text-blue-100 py-6 px-6 text-center text-xs border-t border-blue-900 space-y-1">
        <p>© 2026 江城市空间资产规划与轨道交通保障联合委员会 版权所有</p>
        <p className="opacity-80 font-mono">
          ICP安备 JC41444444号-04 | 维稳安全检测等级：安全锚定 (State Stable)
        </p>
      </div>

      {/* Locked Dialog Box popup (Eerie system tone) */}
      <AnimatePresence>
        {showLockedModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-neutral-900 border-2 border-red-800 text-white p-6 max-w-md w-full rounded shadow-2xl relative overflow-hidden text-sm"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-red-600 animate-pulse"></div>
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-red-950/50 border border-red-700 text-red-500 rounded">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-base font-bold text-red-400 font-serif tracking-wide">
                    ⚠️ 访问请求已拦截 | ERR_DEVAL_LOCKED
                  </h3>
                  <p className="text-gray-300 text-xs leading-relaxed font-serif">
                    {lockedModalMessage}
                  </p>
                  <p className="text-[10px] text-red-500 font-mono bg-red-950/20 p-2 border border-red-900/30 rounded">
                    SECURITY_LOCKOUT: COGNITIVE_资质未授信 | 请点击【首页】点击按钮强制完成【心理测评】
                  </p>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  id="btn-close-locked-modal"
                  onClick={() => setShowLockedModal(false)}
                  className="bg-red-800 hover:bg-red-700 text-white font-bold px-4 py-2 text-xs rounded transition-colors duration-150 cursor-pointer"
                >
                  无条件服从并返回
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
