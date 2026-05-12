import { motion } from 'framer-motion';

export default function StatCard({ label, value, sub, trend, color = 'blue', icon: Icon, delay = 0 }) {
  const colorMap = {
    blue:   { text: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/20',   icon: 'text-blue-400' },
    green:  { text: 'text-emerald-400',bg: 'bg-emerald-500/10',border: 'border-emerald-500/20',icon: 'text-emerald-400' },
    red:    { text: 'text-red-400',    bg: 'bg-red-500/10',    border: 'border-red-500/20',    icon: 'text-red-400' },
    amber:  { text: 'text-amber-400',  bg: 'bg-amber-500/10',  border: 'border-amber-500/20',  icon: 'text-amber-400' },
    violet: { text: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', icon: 'text-violet-400' },
  };
  const c = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className={`rounded-xl p-4 glass border ${c.border} flex flex-col gap-2`}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</span>
        {Icon && (
          <div className={`w-7 h-7 rounded-lg ${c.bg} flex items-center justify-center`}>
            <Icon size={14} className={c.icon} />
          </div>
        )}
      </div>
      <div className={`text-2xl font-bold ${c.text}`}>{value}</div>
      {(sub || trend) && (
        <div className="flex items-center gap-2 text-xs text-slate-500">
          {sub && <span>{sub}</span>}
          {trend && (
            <span className={trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-red-400' : 'text-slate-500'}>
              {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {Math.abs(trend)}%
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}
