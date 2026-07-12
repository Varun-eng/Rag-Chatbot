import React from 'react';

const Sidebar = ({ currentView, setCurrentView, collapsed, setCollapsed }) => {
  const navItems = [
    { id: 'chat', icon: '💬', label: 'Chat', badge: '3' },
    { id: 'visualize', icon: '🧠', label: 'Visualize' },
    { id: 'docs', icon: '📄', label: 'Documents' },
    { id: 'analytics', icon: '📊', label: 'Analytics' },
    { id: 'settings', icon: '⚙', label: 'Settings' },
  ];

  return (
    <div className={`
      w-[224px] flex-shrink-0 bg-[rgba(11,15,28,0.95)] border-r border-[rgba(255,255,255,0.08)] flex flex-col transition-[width] duration-300 overflow-hidden
      ${collapsed ? 'w-14' : ''}
    `}>
      <div className="px-3 py-3.5 border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between">
        <div className={`text-[11px] font-semibold text-[#94a3b8] ${collapsed ? 'hidden' : ''}`}>
          Navigation
        </div>
        <button 
          className="w-6.5 h-6.5 bg-transparent border border-[rgba(255,255,255,0.08)] rounded-[7px] text-[#64748b] cursor-pointer text-[13px] flex items-center justify-center transition-all hover:bg-[#141b2d] hover:text-[#cbd5e1] hover:border-[rgba(255,255,255,0.12)] flex-shrink-0"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? '⟩' : '⟨'}
        </button>
      </div>

      <div className="p-2 flex-1 overflow-y-auto">
        <div className={`text-[10px] font-semibold tracking-[.1em] uppercase text-[#64748b] px-4 pt-3.5 pb-1.5 whitespace-nowrap ${collapsed ? 'hidden' : ''}`}>
          Workspace
        </div>
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`
              flex items-center gap-2.5 px-2.5 py-2 rounded-lg mb-0.5 cursor-pointer transition-all whitespace-nowrap overflow-hidden border border-transparent
              ${currentView === item.id 
                ? 'bg-gradient-to-br from-[rgba(109,40,217,0.22)] to-[rgba(8,145,178,0.1)] text-[#a78bfa] border-[rgba(109,40,217,0.25)]' 
                : 'text-[#94a3b8] hover:bg-[#151d2e] hover:text-[#cbd5e1]'
              }
            `}
            onClick={() => setCurrentView(item.id)}
          >
            <span className="text-[16px] w-[22px] text-center flex-shrink-0">{item.icon}</span>
            <span className={`text-[12.5px] font-medium flex-1 ${collapsed ? 'hidden' : ''}`}>{item.label}</span>
            {item.badge && !collapsed && (
              <span className="bg-[#7c3aed] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-[10px] flex-shrink-0">
                {item.badge}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className={`p-3 border-t border-[rgba(255,255,255,0.05)] ${collapsed ? 'hidden' : ''}`}>
        <div className="bg-gradient-to-br from-[rgba(109,40,217,0.18)] to-[rgba(8,145,178,0.12)] border border-[rgba(109,40,217,0.25)] rounded-xl p-2.5">
          <div className="text-[11px] font-bold text-[#a78bfa] mb-0.5">🚀 Pro Plan</div>
          <div className="text-[10px] text-[#64748b] leading-5">Unlimited queries · All models · Priority support</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;