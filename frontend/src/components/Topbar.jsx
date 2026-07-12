import React, { useState } from 'react';

const Topbar = () => {
  const [bgOn, setBgOn] = useState(true);

  return (
    <div className="h-[54px] flex-shrink-0 flex items-center px-[18px] gap-3.5 bg-[rgba(6,10,18,0.9)] border-b border-[rgba(255,255,255,0.08)] backdrop-blur-[20px]">
      <a href="#" className="flex items-center gap-2.5 text-[15px] font-bold tracking-[-0.4px] text-[#f8fafc] no-underline" onClick={(e) => e.preventDefault()}>
        <div className="w-[30px] h-[30px] bg-gradient-to-br from-[#7c3aed] to-[#0891b2] rounded-[9px] flex items-center justify-center text-[15px] shadow-[0_0_24px_rgba(109,40,217,0.45)] flex-shrink-0">
          ⬡
        </div>
        <div>
          <div>RAG Mind</div>
          <div className="text-[10px] font-normal text-[#64748b] tracking-[.05em]">Knowledge Intelligence</div>
        </div>
      </a>
      
      <div className="flex-1" />
      
      <div className="flex items-center gap-1.5 px-3 py-1 border border-[rgba(16,185,129,0.3)] rounded-[20px] text-[11px] text-[#34d399]">
        <span className="w-1.5 h-1.5 bg-[#34d399] rounded-full animate-[pulse-slow_2.2s_infinite]" />
        API Connected
      </div>
      
      <div className="w-px h-[22px] bg-[rgba(255,255,255,0.08)]" />
      
      <select className="bg-[#101624] border border-[rgba(255,255,255,0.08)] rounded-lg px-2.5 py-1 text-[#f8fafc] text-[11px] font-sans cursor-pointer outline-none focus:border-[#8b5cf6]">
        <option>claude-sonnet-4-6</option>
        <option>gpt-4o</option>
        <option>gpt-4o-mini</option>
      </select>
      
      <button 
        className="bg-transparent border border-[rgba(255,255,255,0.12)] rounded-lg px-3 py-1 text-[#94a3b8] cursor-pointer text-[12px] font-sans transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa]"
        onClick={() => setBgOn(!bgOn)}
      >
        {bgOn ? '✦ Particles ON' : '✦ Particles OFF'}
      </button>
      
      <div className="w-[30px] h-[30px] bg-gradient-to-br from-[#7c3aed] to-[#f59e0b] rounded-full flex items-center justify-center font-bold text-[12px] cursor-pointer flex-shrink-0">
        A
      </div>
    </div>
  );
};

export default Topbar;