import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Chart } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Visualizations = ({ documents }) => {
  const kgRef = useRef(null);
  const [pipelineStep, setPipelineStep] = useState(6);

  // Knowledge Graph
  useEffect(() => {
    if (!kgRef.current) return;

    const W = kgRef.current.clientWidth || 580;
    const H = 200;

    const nodes = [
      { id: 'transformers', label: 'Transformers', r: 24, color: '#7c3aed' },
      { id: 'attention', label: 'Attention', r: 20, color: '#22d3ee' },
      { id: 'embedding', label: 'Embedding', r: 17, color: '#f59e0b' },
      { id: 'bert', label: 'BERT', r: 16, color: '#ef4444' },
      { id: 'gpt', label: 'GPT', r: 16, color: '#10b981' },
      { id: 'positional', label: 'Positional Enc.', r: 14, color: '#f59e0b' },
      { id: 'multihead', label: 'Multi-head Attn', r: 16, color: '#22d3ee' },
      { id: 'ffn', label: 'FFN', r: 13, color: '#7c3aed' },
      { id: 'layernorm', label: 'LayerNorm', r: 12, color: '#64748b' },
      { id: 'rag', label: 'RAG', r: 18, color: '#c084fc' },
    ];

    const links = [
      { s: 'transformers', t: 'attention', w: 2.2 },
      { s: 'transformers', t: 'embedding', w: 1.8 },
      { s: 'transformers', t: 'bert', w: 1.6 },
      { s: 'transformers', t: 'gpt', w: 1.6 },
      { s: 'attention', t: 'multihead', w: 2 },
      { s: 'attention', t: 'positional', w: 1.4 },
      { s: 'multihead', t: 'ffn', w: 1.8 },
      { s: 'bert', t: 'embedding', w: 1.4 },
      { s: 'ffn', t: 'layernorm', w: 1.2 },
      { s: 'rag', t: 'embedding', w: 1.8 },
      { s: 'rag', t: 'transformers', w: 1.6 },
    ];

    const svg = d3.select(kgRef.current)
      .attr('viewBox', `0 0 ${W} ${H}`)
      .style('width', '100%')
      .style('height', '200px')
      .style('cursor', 'grab');

    svg.selectAll('*').remove();

    const nodeById = Object.fromEntries(nodes.map(n => [n.id, n]));
    const linkData = links.map(l => ({ source: l.s, target: l.t, w: l.w }));

    const sim = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(linkData).id(d => d.id).distance(70))
      .force('charge', d3.forceManyBody().strength(-220))
      .force('center', d3.forceCenter(W / 2, H / 2))
      .force('collision', d3.forceCollide().radius(d => d.r + 8))
      .force('x', d3.forceX(W / 2).strength(0.05))
      .force('y', d3.forceY(H / 2).strength(0.07));

    const linkG = svg.append('g');
    const nodeG = svg.append('g');

    const linkEl = linkG.selectAll('line').data(linkData).join('line')
      .attr('stroke', 'rgba(109,40,217,0.35)')
      .attr('stroke-width', d => d.w);

    const nodeEl = nodeG.selectAll('g').data(nodes).join('g')
      .style('cursor', 'pointer')
      .call(d3.drag()
        .on('start', (e, d) => { if (!e.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
        .on('drag', (e, d) => { d.fx = e.x; d.fy = e.y; })
        .on('end', (e, d) => { if (!e.active) sim.alphaTarget(0); d.fx = null; d.fy = null; }));

    nodeEl.append('circle')
      .attr('r', d => d.r)
      .attr('fill', d => d.color + '28')
      .attr('stroke', d => d.color)
      .attr('stroke-width', 1.6);

    nodeEl.append('text')
      .text(d => d.label)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .style('fill', '#e2e8f0')
      .style('font-size', '9px')
      .style('font-family', 'Inter,sans-serif')
      .style('pointer-events', 'none');

    nodeEl
      .on('mouseover', function(e, d) {
        d3.select(this).select('circle').attr('r', d.r * 1.28).attr('fill', d.color + '55');
      })
      .on('mouseout', function(e, d) {
        d3.select(this).select('circle').attr('r', d.r).attr('fill', d.color + '28');
      });

    sim.on('tick', () => {
      const pad = 28;
      linkEl.attr('x1', d => d.source.x).attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x).attr('y2', d => d.target.y);
      nodeEl.attr('transform', d => {
        d.x = Math.max(pad, Math.min(W - pad, d.x));
        d.y = Math.max(pad, Math.min(H - pad, d.y));
        return `translate(${d.x},${d.y})`;
      });
    });

    return () => {
      sim.stop();
    };
  }, []);

  // RAG Pipeline Steps
  const ragStages = [
    'Query received',
    'Embedding query',
    'Vector similarity search',
    'Chunk retrieval',
    'Context assembly',
    'LLM generation',
    'Response complete'
  ];

  // Response Time Chart Data
  const latencyData = {
    labels: Array.from({ length: 12 }, (_, i) => `Q${i+1}`),
    datasets: [{
      label: 'Latency (ms)',
      data: [820, 650, 920, 780, 1100, 840, 760, 980, 640, 880, 720, 950],
      borderColor: '#7c3aed',
      backgroundColor: 'rgba(109,40,217,0.12)',
      fill: true,
      tension: 0.4,
      borderWidth: 2,
      pointBackgroundColor: '#a78bfa',
      pointRadius: 3,
      pointHoverRadius: 6,
    }]
  };

  const latencyOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c) => `${c.parsed.y} ms` } }
    },
    scales: {
      x: { ticks: { color: '#64748b', font: { size: 10, family: 'Inter' } }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { ticks: { color: '#64748b', font: { size: 10 }, callback: (v) => v + 'ms' }, grid: { color: 'rgba(255,255,255,0.04)' } }
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex border-b border-[rgba(255,255,255,0.08)] bg-[rgba(11,15,28,0.8)] px-4 gap-0.5 flex-shrink-0">
        <div className="px-3.5 py-2.5 text-[12.5px] text-[#a78bfa] cursor-pointer border-b-2 border-[#8b5cf6] font-medium">🧠 Knowledge Graph</div>
        <div className="px-3.5 py-2.5 text-[12.5px] text-[#64748b] cursor-pointer hover:text-[#cbd5e1] transition-colors">📡 Embeddings</div>
        <div className="px-3.5 py-2.5 text-[12.5px] text-[#64748b] cursor-pointer hover:text-[#cbd5e1] transition-colors">📈 Timeline</div>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5 auto-rows-auto">
          {/* Knowledge Graph */}
          <div className="col-span-1 lg:col-span-2 bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5 min-h-[230px] transition-all hover:border-[rgba(109,40,217,0.3)] hover:shadow-[0_0_24px_rgba(109,40,217,0.45)]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Document Knowledge Graph</span>
              <span className="text-[10px] text-[#64748b] ml-auto font-normal tracking-normal">Drag nodes to explore</span>
            </div>
            <svg ref={kgRef} style={{ width: '100%', height: '200px', cursor: 'grab' }} />
          </div>

          {/* Confidence Gauge */}
          <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5 transition-all hover:border-[rgba(109,40,217,0.3)] hover:shadow-[0_0_24px_rgba(109,40,217,0.45)]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Response Confidence</span>
            </div>
            <div className="flex flex-col items-center gap-2.5">
              <svg width="170" height="105" viewBox="0 0 170 105">
                <defs>
                  <linearGradient id="gauge-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ef4444"/>
                    <stop offset="50%" stopColor="#f59e0b"/>
                    <stop offset="100%" stopColor="#10b981"/>
                  </linearGradient>
                </defs>
                <path d="M25 95 A60 60 0 0 1 145 95" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="13" strokeLinecap="round"/>
                <path d="M25 95 A60 60 0 0 1 145 95" fill="none" stroke="url(#gauge-grad)" strokeWidth="13" strokeLinecap="round" strokeDasharray="188" strokeDashoffset="56" />
                <text x="85" y="84" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800" fontFamily="Inter,sans-serif">87%</text>
                <text x="85" y="100" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="Inter,sans-serif">Response confidence</text>
              </svg>
              <div className="flex gap-3.5 text-[11px] text-[#64748b]">
                <span>🔴 Low</span>
                <span>🟡 Med</span>
                <span>🟢 High</span>
              </div>
            </div>
          </div>

          {/* RAG Pipeline */}
          <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5 transition-all hover:border-[rgba(109,40,217,0.3)] hover:shadow-[0_0_24px_rgba(109,40,217,0.45)]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">RAG Pipeline</span>
            </div>
            <div className="flex flex-col gap-0.5">
              {ragStages.map((stage, idx) => {
                const state = idx < pipelineStep ? 'done' : idx === pipelineStep ? 'active' : 'idle';
                return (
                  <div key={idx} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all text-[11.5px] ${
                    state === 'done' ? 'text-[#94a3b8]' :
                    state === 'active' ? 'bg-[rgba(109,40,217,0.15)] border border-[rgba(109,40,217,0.25)] text-[#a78bfa]' :
                    'text-[#64748b]'
                  }`}>
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      state === 'done' ? 'bg-[#22d3ee]' :
                      state === 'active' ? 'bg-[#8b5cf6] shadow-[0_0_10px_#7c3aed] animate-pulse' :
                      'bg-[#64748b]'
                    }`} />
                    <span>{stage}</span>
                    {state === 'done' && <span className="ml-auto text-[11px] text-[#22d3ee]">✓</span>}
                    {state === 'active' && <span className="ml-auto text-[11px] text-[#a78bfa] animate-spin">⟳</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Token Usage */}
          <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5 transition-all hover:border-[rgba(109,40,217,0.3)] hover:shadow-[0_0_24px_rgba(109,40,217,0.45)]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Token Usage</span>
            </div>
            <div className="flex items-center gap-3.5">
              <svg width="80" height="80" viewBox="0 0 80 80">
                <defs>
                  <linearGradient id="tok-g" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7c3aed"/>
                    <stop offset="100%" stopColor="#22d3ee"/>
                  </linearGradient>
                </defs>
                <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9"/>
                <circle cx="40" cy="40" r="32" fill="none" stroke="url(#tok-g)" strokeWidth="9" strokeDasharray="201" strokeDashoffset="70" strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
                <text x="40" y="37" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif">65%</text>
                <text x="40" y="50" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="Inter,sans-serif">Used</text>
              </svg>
              <div className="flex flex-col gap-1">
                <div className="text-[22px] font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] text-transparent bg-clip-text">65.2K</div>
                <div className="text-[11px] text-[#64748b]">of 100K tokens</div>
                <div className="mt-2 flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[10px] text-[#64748b]">
                    <span className="w-[55px]">Input</span>
                    <div className="flex-1 h-1.5 bg-[#151d2e] rounded overflow-hidden">
                      <div className="h-full rounded bg-[#8b5cf6]" style={{ width: '70%' }} />
                    </div>
                    <span>45.6K</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-[#64748b]">
                    <span className="w-[55px]">Output</span>
                    <div className="flex-1 h-1.5 bg-[#151d2e] rounded overflow-hidden">
                      <div className="h-full rounded bg-[#22d3ee]" style={{ width: '30%' }} />
                    </div>
                    <span>19.6K</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Response Time Chart */}
          <div className="col-span-1 lg:col-span-2 bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3.5 transition-all hover:border-[rgba(109,40,217,0.3)] hover:shadow-[0_0_24px_rgba(109,40,217,0.45)]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[.07em]">Response Latency (ms) — Last 12 queries</span>
            </div>
            <div style={{ height: '140px' }}>
              <Chart type="line" data={latencyData} options={latencyOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizations;