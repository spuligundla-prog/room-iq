import { motion } from 'framer-motion';
import { Thermometer, Badge, Wifi, CalendarCheck, Monitor } from 'lucide-react';

const SIGNALS = [
  { key: 'sensor',   label: 'Occupancy Sensor', icon: Thermometer },
  { key: 'badge',    label: 'Badge/Access',      icon: Badge },
  { key: 'wifi',     label: 'WiFi Devices',      icon: Wifi },
  { key: 'calendar', label: 'Calendar Activity', icon: CalendarCheck },
  { key: 'av',       label: 'AV/Screen Active',  icon: Monitor },
];

export default function SignalBar({ signals }) {
  return (
    <div className="space-y-2">
      {SIGNALS.map(({ key, label, icon: Icon }) => {
        const val = signals[key] ?? 0;
        const color = val >= 70 ? '#22c55e' : val >= 40 ? '#f59e0b' : val >= 10 ? '#f97316' : '#ef4444';
        return (
          <div key={key} className="flex items-center gap-3">
            <Icon size={12} className="text-slate-500 flex-shrink-0" />
            <span className="text-xs text-slate-400 w-32 flex-shrink-0">{label}</span>
            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: color }}
                initial={{ width: 0 }}
                animate={{ width: `${val}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
            <span className="text-xs font-mono w-8 text-right" style={{ color }}>{val}%</span>
          </div>
        );
      })}
    </div>
  );
}
