import React from 'react';

const RightPanel = ({ documents }) => {
    const words = [
        { w: 'Transformer', s: 21, c: '#a78bfa' },
        { w: 'Attention', s: 18, c: '#22d3ee' },
        { w: 'BERT', s: 16, c: '#fcd34d' },
        { w: 'Embedding', s: 15, c: '#c084fc' },
        { w: 'GPT', s: 15, c: '#34d399' },
        { w: 'Neural', s: 14, c: '#f59e0b' },
        { w: 'Encoder', s: 13, c: '#22d3ee' },
        { w: 'Decoder', s: 13, c: '#a78bfa' },
        { w: 'Softmax', s: 12, c: '#94a3b8' },
        { w: 'Query', s: 14, c: '#c084fc' },
        { w: 'Key', s: 12, c: '#22d3ee' },
        { w: 'Value', s: 12, c: '#a78bfa' },
        { w: 'Layer Norm', s: 11, c: '#64748b' },
        { w: 'FFN', s: 13, c: '#fcd34d' },
        { w: 'Self-Attention', s: 14, c: '#34d399' },
    ];

    const quickQuestions = [
        'Summarize all documents',
        'What are the main topics?',
        'Compare the key arguments',
        'What are the most important formulas?',
        'Identify knowledge gaps'
    ];

    return (
        <div className="w-[272px] flex-shrink-0 bg-[rgba(11,15,28,0.95)] border-l border-[rgba(255,255,255,0.08)] overflow-y-auto flex flex-col gap-0">
            {/* Stats */}
            <div className="p-3.5 border-b border-[rgba(255,255,255,0.05)]">
                <div className="text-[10px] font-semibold tracking-[.08em] uppercase text-[#64748b] mb-2.5 flex items-center gap-1.5">📊 Knowledge base</div>
                <div className="grid grid-cols-2 gap-2">
                    <div className="bg-[#151d2e] border border-[rgba(255,255,255,0.08)] rounded-lg p-2.5 text-center">
                        <div className="text-[19px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight">{documents.length}</div>
                        <div className="text-[10px] text-[#64748b] mt-0.5 font-medium uppercase tracking-[.05em]">Docs</div>
                    </div>
                    <div className="bg-[#151d2e] border border-[rgba(255,255,255,0.08)] rounded-lg p-2.5 text-center">
                        <div className="text-[19px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight">2,847</div>
                        <div className="text-[10px] text-[#64748b] mt-0.5 font-medium uppercase tracking-[.05em]">Chunks</div>
                    </div>
                    <div className="bg-[#151d2e] border border-[rgba(255,255,255,0.08)] rounded-lg p-2.5 text-center">
                        <div className="text-[19px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight">94%</div>
                        <div className="text-[10px] text-[#64748b] mt-0.5 font-medium uppercase tracking-[.05em]">Accuracy</div>
                    </div>
                    <div className="bg-[#151d2e] border border-[rgba(255,255,255,0.08)] rounded-lg p-2.5 text-center">
                        <div className="text-[19px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight">1.2s</div>
                        <div className="text-[10px] text-[#64748b] mt-0.5 font-medium uppercase tracking-[.05em]">Avg time</div>
                    </div>
                </div>
            </div>

            {/* Pipeline status */}
            <div className="p-3.5 border-b border-[rgba(255,255,255,0.05)]">
                <div className="text-[10px] font-semibold tracking-[.08em] uppercase text-[#64748b] mb-2.5 flex items-center gap-1.5">⚡ Pipeline status</div>
                <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-1.5 py-1 text-[11.5px] text-[#94a3b8]">
                        <span className="text-[#22d3ee]">●</span> Indexing — complete
                    </div>
                    <div className="flex items-center gap-1.5 py-1 text-[11.5px] text-[#94a3b8]">
                        <span className="text-[#22d3ee]">●</span> Embedding — active
                    </div>
                    <div className="flex items-center gap-1.5 py-1 text-[11.5px] text-[#94a3b8]">
                        <span className="text-[#22d3ee]">●</span> Vector store — ready
                    </div>
                    <div className="flex items-center gap-1.5 py-1 text-[11.5px] text-[#94a3b8]">
                        <span className="text-[#22d3ee]">●</span> API — connected
                    </div>
                </div>
            </div>

            {/* Quick questions */}
            <div className="p-3.5 border-b border-[rgba(255,255,255,0.05)]">
                <div className="text-[10px] font-semibold tracking-[.08em] uppercase text-[#64748b] mb-2.5 flex items-center gap-1.5">💡 Quick start</div>
                {quickQuestions.map((q, i) => (
                    <button key={i} className="w-full text-left bg-[#151d2e] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2.5 text-[12px] text-[#94a3b8] font-sans cursor-pointer transition-all mb-1.5 last:mb-0 hover:border-[#8b5cf6] hover:text-[#a78bfa] hover:bg-[rgba(109,40,217,0.1)]">
                        {q}
                    </button>
                ))}
            </div>

            {/* Word cloud */}
            <div className="p-3.5 flex-1 overflow-hidden">
                <div className="text-[10px] font-semibold tracking-[.08em] uppercase text-[#64748b] mb-2.5 flex items-center gap-1.5">☁ Key terms</div>
                <div className="leading-[2]">
                    {words.map((word, i) => (
                        <span
                            key={i}
                            className="inline-block cursor-pointer transition-all mx-0.5 hover:opacity-75 hover:scale-105"
                            style={{ fontSize: `${word.s}px`, color: word.c }}
                        >
                            {word.w}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RightPanel;