import React, { useEffect, useRef } from 'react';
import { Chart } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Analytics = ({ documents }) => {
    const counterRefs = useRef({});

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#94a3b8', font: { size: 10 }, boxWidth: 10, padding: 10, borderRadius: 3 } } },
        scales: {
            x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
            y: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } }
        }
    };

    // Query Volume Data
    const queryVolumeData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Queries',
            data: [14, 22, 9, 28, 19, 35, 16],
            backgroundColor: 'rgba(109,40,217,0.65)',
            borderColor: '#7c3aed',
            borderWidth: 1,
            borderRadius: 5,
        }]
    };

    // Document Types Data
    const docTypesData = {
        labels: ['PDF (65%)', 'TXT (20%)', 'DOCX (15%)'],
        datasets: [{
            data: [65, 20, 15],
            backgroundColor: ['#7c3aed', '#22d3ee', '#f59e0b'],
            borderColor: 'transparent',
            borderWidth: 0,
            hoverOffset: 6,
        }]
    };

    // Top Questions Data
    const topQuestionsData = {
        labels: ['Attention mechanism', 'How transformers work', 'BERT vs GPT', 'Positional encoding', 'Self-attention'],
        datasets: [{
            label: 'Queries',
            data: [47, 38, 29, 24, 19],
            backgroundColor: 'rgba(34,211,238,0.55)',
            borderColor: '#22d3ee',
            borderWidth: 1,
            borderRadius: 5,
        }]
    };

    // Latency Trend Data
    const latencyTrendData = {
        labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
        datasets: [{
            label: 'Avg latency (ms)',
            data: [1850, 1620, 1490, 1340, 1280, 1200, 1180, 1150],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16,185,129,0.1)',
            fill: true,
            tension: 0.45,
            borderWidth: 2,
            pointBackgroundColor: '#34d399',
            pointRadius: 3,
        }]
    };

    useEffect(() => {
        // Animate counters
        const targets = [
            { id: 'a-docs', target: documents.length, suffix: '', decimals: 0 },
            { id: 'a-chunks', target: 2847, suffix: '', decimals: 0 },
            { id: 'a-queries', target: 156, suffix: '', decimals: 0 },
            { id: 'a-time', target: 1.2, suffix: 's', decimals: 1 },
        ];

        targets.forEach(({ id, target, suffix, decimals }) => {
            const el = document.getElementById(id);
            if (!el) return;
            let v = 0;
            const step = target / 40;
            const iv = setInterval(() => {
                v = Math.min(v + step, target);
                el.textContent = (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString()) + suffix;
                if (v >= target) clearInterval(iv);
            }, 40);
        });
    }, [documents]);

    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex border-b border-[rgba(255,255,255,0.08)] bg-[rgba(11,15,28,0.8)] px-4 gap-0.5 flex-shrink-0">
                <div className="px-3.5 py-2.5 text-[12.5px] text-[#a78bfa] cursor-pointer border-b-2 border-[#8b5cf6] font-medium">📊 Overview</div>
                <div className="px-3.5 py-2.5 text-[12.5px] text-[#64748b] cursor-pointer hover:text-[#cbd5e1] transition-colors">📑 Reports</div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                {/* Top Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-3.5">
                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-4 text-center transition-all hover:border-[rgba(109,40,217,0.3)]">
                        <div className="text-[28px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight" id="a-docs">0</div>
                        <div className="text-[11px] text-[#64748b] mt-1 font-medium">Documents</div>
                        <div className="text-[11px] text-[#10b981] mt-1">↑ +2 this week</div>
                    </div>
                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-4 text-center transition-all hover:border-[rgba(109,40,217,0.3)]">
                        <div className="text-[28px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight" id="a-chunks">0</div>
                        <div className="text-[11px] text-[#64748b] mt-1 font-medium">Chunks indexed</div>
                        <div className="text-[11px] text-[#10b981] mt-1">↑ +847 this week</div>
                    </div>
                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-4 text-center transition-all hover:border-[rgba(109,40,217,0.3)]">
                        <div className="text-[28px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight" id="a-queries">0</div>
                        <div className="text-[11px] text-[#64748b] mt-1 font-medium">Total queries</div>
                        <div className="text-[11px] text-[#10b981] mt-1">↑ 32 today</div>
                    </div>
                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-4 text-center transition-all hover:border-[rgba(109,40,217,0.3)]">
                        <div className="text-[28px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text leading-tight" id="a-time">—</div>
                        <div className="text-[11px] text-[#64748b] mt-1 font-medium">Avg latency</div>
                        <div className="text-[11px] text-[#10b981] mt-1">↓ 12% faster</div>
                    </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5">
                        <div className="flex items-center gap-1.5 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] flex-shrink-0" />
                            <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Query volume (7 days)</span>
                        </div>
                        <div style={{ height: '150px' }}>
                            <Chart type="bar" data={queryVolumeData} options={chartOptions} />
                        </div>
                    </div>

                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5">
                        <div className="flex items-center gap-1.5 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] flex-shrink-0" />
                            <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Document types</span>
                        </div>
                        <div style={{ height: '150px' }}>
                            <Chart type="doughnut" data={docTypesData} options={{
                                ...chartOptions,
                                cutout: '68%',
                                plugins: {
                                    ...chartOptions.plugins,
                                    legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 10 }, padding: 10, boxWidth: 10, borderRadius: 3 } }
                                }
                            }} />
                        </div>
                    </div>

                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5 md:col-span-2">
                        <div className="flex items-center gap-1.5 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] flex-shrink-0" />
                            <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Top questions asked</span>
                        </div>
                        <div style={{ height: '150px' }}>
                            <Chart type="bar" data={topQuestionsData} options={{
                                ...chartOptions,
                                indexAxis: 'y',
                                plugins: { ...chartOptions.plugins, legend: { display: false } },
                                scales: {
                                    ...chartOptions.scales,
                                    x: { ...chartOptions.scales.x, ticks: { ...chartOptions.scales.x.ticks, callback: (v) => v } },
                                    y: { ...chartOptions.scales.y, grid: { display: false } }
                                }
                            }} />
                        </div>
                    </div>

                    <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5 md:col-span-2">
                        <div className="flex items-center gap-1.5 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] flex-shrink-0" />
                            <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Response latency trend</span>
                        </div>
                        <div style={{ height: '130px' }}>
                            <Chart type="line" data={latencyTrendData} options={{
                                ...chartOptions,
                                plugins: {
                                    ...chartOptions.plugins,
                                    tooltip: { callbacks: { label: (c) => `${c.parsed.y} ms` } }
                                },
                                scales: {
                                    x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
                                    y: { ticks: { color: '#64748b', font: { size: 10 }, callback: (v) => v + 'ms' }, grid: { color: 'rgba(255,255,255,0.04)' } }
                                }
                            }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;