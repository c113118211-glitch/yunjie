"use client";
import { useState } from "react";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const maxChars = 500;

  return (
    <main className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-start pt-24 px-4 bg-[#FFF8F3]">
      
      {/* 右上角粉橘色夢幻發光背景 */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-orange-200 to-pink-200 blur-[120px] opacity-70 pointer-events-none" />
      <div className="absolute top-[10%] right-[10%] w-[300px] h-[300px] rounded-full bg-orange-100 blur-[80px] opacity-50 pointer-events-none" />

      {/* 上方標題與副標 */}
      <div className="z-10 text-center max-w-xl mx-auto mb-8">
        <p className="text-xs text-gray-400 tracking-widest mb-4">— AI × 教學 · 2026 —</p>
        <h1 className="text-6xl font-normal text-[#2C2520] tracking-tight mb-6 font-serif">
          Class<span className="italic font-semibold text-orange-600">Wall.</span>
        </h1>
        <p className="text-[#5C524A] text-sm leading-relaxed tracking-wide">
          一道屬於這間教室的匿名問答牆——<span className="font-medium text-gray-800">想問什麼，就大方問。</span>即時同步、按讚衝榜、誰都看得到。
        </p>
      </div>

      {/* 數據與狀態標籤 */}
      <div className="z-10 flex items-center justify-center gap-3 mb-8 text-xs font-medium">
        <span className="px-3 py-1.5 bg-white/60 border border-gray-100 rounded-full text-gray-600 shadow-sm">
          問題 <span className="font-bold">3</span>
        </span>
        <span className="px-3 py-1.5 bg-white/60 border border-gray-100 rounded-full text-gray-600 shadow-sm">
          總讚 <span className="text-orange-500 font-bold">+1</span> <span className="text-gray-400">(0)</span>
        </span>
        <span className="px-3 py-1.5 bg-white/60 border border-gray-100 rounded-full text-emerald-600 shadow-sm flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          即時連線中
        </span>
      </div>

      {/* 核心提問輸入框卡片 */}
      <div className="z-10 w-full max-w-xl bg-white/40 backdrop-blur-md border border-white/60 rounded-3xl p-6 shadow-xl shadow-orange-900/5">
        
        {/* 輸入框頂部小標籤 */}
        <div className="flex gap-2 mb-4">
          <span className="text-xs bg-gray-100/70 text-gray-500 px-2.5 py-1 rounded-md scale-95">匿名</span>
          <span className="text-xs bg-gray-100/70 text-gray-500 px-2.5 py-1 rounded-md scale-95">全班可見</span>
          <span className="text-xs bg-gray-100/70 text-gray-500 px-2.5 py-1 rounded-md scale-95">即時同步</span>
        </div>

        {/* 無邊框大輸入框 */}
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value.slice(0, maxChars))}
          placeholder="想問什麼？匿名發問，全班都看到..."
          className="w-full h-32 bg-transparent text-gray-700 placeholder-gray-400 focus:outline-none resize-none text-[15px] leading-relaxed border-b border-gray-200/60 pb-4"
        />

        {/* 輸入框底部：字數與送出按鈕 */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-gray-400 font-mono">
            {inputText.length} / {maxChars}
          </span>
          <button 
            className="bg-[#E9967A] hover:bg-[#df8669] text-white text-xs font-medium px-5 py-2.5 rounded-full transition-all duration-200 flex items-center gap-1 shadow-md shadow-orange-700/10"
          >
            送出問題 ↗
          </button>
        </div>
      </div>

    </main>
  );
}