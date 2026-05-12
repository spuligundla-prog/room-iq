import { motion } from 'framer-motion';

const CONFIG = {
  available: { label: 'Available',  dot: 'bg-emerald-400', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/25' },
  occupied:  { label: 'Occupied',   dot: 'bg-blue-400',    bg: 'bg-blue-500/10',    text: 'text-blue-400',    border: 'border-blue-500/25' },
  ghost:     { label: 'Ghost',      dot: 'bg-red-400',     bg: 'bg-red-500/10',     text: 'text-red-400',     border: 'border-red-500/25' },
  releasing: { label: 'Releasing',  dot: 'bg-amber-400',   bg: 'bg-amber-500/10',   text: 'text-amber-400',   border: 'border-amber-500/25' },
};

export default function RoomStatusChip({ status, pulse = false }) {
  const c = CONFIG[status] || CONFIG.available;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${c.bg} ${c.text} border ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} ${pulse && status !== 'available' ? 'animate-pulse' : ''}`} />
      {c.label}
    </span>
  );
}
