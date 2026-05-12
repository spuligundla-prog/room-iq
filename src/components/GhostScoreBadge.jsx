import { motion } from 'framer-motion';

export default function GhostScoreBadge({ score, size = 'md' }) {
  const color = score >= 75 ? 'red' : score >= 50 ? 'amber' : score >= 25 ? 'yellow' : 'green';
  const colorMap = {
    red:   { bg: 'bg-red-500/15',   border: 'border-red-500/30',   text: 'text-red-400',   ring: '#ef4444' },
    amber: { bg: 'bg-amber-500/15', border: 'border-amber-500/30', text: 'text-amber-400', ring: '#f59e0b' },
    yellow:{ bg: 'bg-yellow-500/15',border: 'border-yellow-500/30',text: 'text-yellow-400',ring: '#eab308' },
    green: { bg: 'bg-emerald-500/15',border: 'border-emerald-500/30',text: 'text-emerald-400',ring: '#22c55e' },
  };
  const c = colorMap[color];
  const r = size === 'lg' ? 24 : 18;
  const stroke = size === 'lg' ? 3 : 2.5;
  const circumference = 2 * Math.PI * r;
  const dash = (score / 100) * circumference;

  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full ${c.bg} border ${c.border}`}>
      <svg width={size === 'lg' ? 52 : 40} height={size === 'lg' ? 52 : 40} className="-my-1">
        <circle cx={size === 'lg' ? 26 : 20} cy={size === 'lg' ? 26 : 20} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
        <motion.circle
          cx={size === 'lg' ? 26 : 20} cy={size === 'lg' ? 26 : 20} r={r}
          fill="none" stroke={c.ring} strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          strokeLinecap="round"
          transform={`rotate(-90 ${size === 'lg' ? 26 : 20} ${size === 'lg' ? 26 : 20})`}
          animate={{ strokeDashoffset: circumference - dash }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        />
        <text x={size === 'lg' ? 26 : 20} y={size === 'lg' ? 26 : 20} textAnchor="middle" dominantBaseline="central"
          fill={c.ring} fontSize={size === 'lg' ? 11 : 9} fontWeight="700">{score}</text>
      </svg>
      <span className={`text-xs font-semibold ${c.text}`}>
        {score >= 75 ? 'Ghost' : score >= 50 ? 'Suspect' : score >= 25 ? 'Uncertain' : 'Active'}
      </span>
    </div>
  );
}
