/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg0: '#060a12',
        bg1: '#0b0f1c',
        bg2: '#101624',
        bg3: '#151d2e',
        bg4: '#1a2338',
        surface: '#141b2d',
        surface2: '#1c2540',
        purple: '#6d28d9',
        purple2: '#7c3aed',
        purple3: '#8b5cf6',
        purple4: '#a78bfa',
        teal: '#0e7490',
        teal2: '#0891b2',
        teal3: '#22d3ee',
        gold: '#d97706',
        gold2: '#f59e0b',
        gold3: '#fcd34d',
        green: '#059669',
        green2: '#10b981',
        red: '#dc2626',
        red2: '#ef4444',
        t1: '#f8fafc',
        t2: '#cbd5e1',
        t3: '#94a3b8',
        t4: '#64748b',
      }
    },
  },
  plugins: [],
}