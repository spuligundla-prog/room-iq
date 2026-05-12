import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, RadarChart,
  PolarGrid, PolarAngleAxis, Radar, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, Users, Leaf, Clock } from 'lucide-react';
import { UTILIZATION_HISTORY, HOURLY_DEMAND } from '../data/mockData';

const PERIOD_OPTIONS = ['Today', 'This Week', 'This Month', 'Q2'];

const ROOM_UTILIZATION = [
  { name: 'Atlas', utilization: 45, ghostRate: 8, capacity: 2 },
  { name: 'Beacon', utilization: 82, ghostRate: 12, capacity: 4 },
  { name: 'Cascade', utilization: 58, ghostRate: 34, capacity: 6 },
  { name: 'Drift', utilization: 38, ghostRate: 5, capacity: 8 },
  { name: 'Eclipse', utilization: 71, ghostRate: 28, capacity: 12 },
  { name: 'Flare', utilization: 89, ghostRate: 9, capacity: 14 },
  { name: 'Gradient', utilization: 22, ghostRate: 41, capacity: 20 },
  { name: 'Horizon', utilization: 67, ghostRate: 18, capacity: 4 },
  { name: 'Ion', utilization: 53, ghostRate: 22, capacity: 8 },
  { name: 'Juno', utilization: 31, ghostRate: 15, capacity: 16 },
];

const SIZE_DISTRIBUTION = [
  { name: 'Right-sized (±1)', value: 38, color: '#22c55e' },
  { name: 'Slightly over (1-2x)', value: 29, color: '#3b82f6' },
  { name: 'Oversized (2-4x)', value: 24, color: '#f59e0b' },
  { name: 'Greatly over (4x+)', value: 9, color: '#ef4444' },
];

const TEAM_DATA = [
  { team: 'Product', utilization: 74, ghostRate: 18, oversizeRate: 31 },
  { team: 'Engineering', utilization: 82, ghostRate: 12, oversizeRate: 22 },
  { team: 'Sales', utilization: 68, ghostRate: 24, oversizeRate: 47 },
  { team: 'Design', utilization: 71, ghostRate: 15, oversizeRate: 28 },
  { team: 'Finance', utilization: 55, ghostRate: 32, oversizeRate: 38 },
  { team: 'HR', utilization: 48, ghostRate: 28, oversizeRate: 41 },
];

const RADAR_DATA = [
  { metric: 'Utilization', current: 61, target: 80 },
  { metric: 'Right-sizing', current: 53, target: 85 },
  { metric: 'Check-in rate', current: 72, target: 90 },
  { metric: 'Ghost reduction', current: 64, target: 95 },
  { metric: 'Satisfaction', current: 78, target: 90 },
  { metric: 'Sustainability', current: 68, target: 85 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-lg px-3 py-2 text-xs space-y-1">
      <div className="text-white font-medium">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="flex gap-2" style={{ color: p.color }}>
          <span>{p.name}:</span><span className="font-bold">{p.value}{typeof p.value === 'number' && p.value <= 100 ? '%' : ''}</span>
        </div>
      ))}
    </div>
  );
};

export default function Analytics() {
  const [period, setPeriod] = useState('This Week');
  const [heatmapMetric, setHeatmapMetric] = useState('utilization');

  const maxUtil = Math.max(...ROOM_UTILIZATION.map(r => r.utilization));

  return (
    <div className="space-y-6">
      {/* Period selector */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-400">Showing analytics for <strong className="text-white">{period}</strong></div>
        <div className="flex gap-1 bg-white/5 rounded-lg p-1">
          {PERIOD_OPTIONS.map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                period === p ? 'bg-blue-600/30 text-blue-300' : 'text-slate-500 hover:text-slate-300'
              }`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Avg Utilization', value: '61%', change: -8, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: BarChart3 },
          { label: 'Ghost Booking Rate', value: '28%', change: +5, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: TrendingDown },
          { label: 'Oversize Rate', value: '47%', change: +12, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: Users },
          { label: 'Carbon Saved', value: '12kg', change: +22, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: Leaf },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`rounded-xl p-4 glass border ${s.border}`}>
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs text-slate-500">{s.label}</span>
              <s.icon size={14} className={s.color} />
            </div>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className={`text-xs mt-1 flex items-center gap-1 ${s.change > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
              {s.change > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {Math.abs(s.change)}% vs last week
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* 7-day trend */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-xl p-4 border border-white/8">
          <div className="text-sm font-semibold text-white mb-1">Utilization Trend</div>
          <div className="text-xs text-slate-500 mb-4">7-day booked vs. occupied vs. ghost</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={UTILIZATION_HISTORY}>
              <defs>
                {[['gB2','#3b82f6'],['gO2','#22c55e'],['gG2','#ef4444']].map(([id, color]) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="booked" name="Booked" stroke="#3b82f6" fill="url(#gB2)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="occupied" name="Occupied" stroke="#22c55e" fill="url(#gO2)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="ghost" name="Ghost" stroke="#ef4444" fill="url(#gG2)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Hourly demand */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass rounded-xl p-4 border border-white/8">
          <div className="text-sm font-semibold text-white mb-1">Hourly Demand Curve</div>
          <div className="text-xs text-slate-500 mb-4">% of capacity in demand per hour</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={HOURLY_DEMAND}>
              <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="demand" name="Demand" radius={[3,3,0,0]}
                fill="url(#demandGrad)"
              >
                {HOURLY_DEMAND.map((entry, i) => (
                  <Cell key={i} fill={entry.demand >= 85 ? '#ef4444' : entry.demand >= 65 ? '#f59e0b' : '#3b82f6'} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-3 mt-1 text-xs text-slate-500">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-red-500/80" /> Peak (85%+)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-amber-500/80" /> Busy (65-85%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-blue-500/80" /> Normal</span>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Room utilization heatmap list */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="col-span-2 glass rounded-xl border border-white/8 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="text-sm font-semibold text-white">Room Performance</div>
            <div className="flex gap-1">
              {['utilization','ghostRate'].map(m => (
                <button key={m} onClick={() => setHeatmapMetric(m)}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    heatmapMetric === m ? 'bg-blue-600/25 text-blue-300' : 'text-slate-500 hover:text-slate-300'
                  }`}>
                  {m === 'utilization' ? 'Utilization' : 'Ghost Rate'}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-white/5">
            {ROOM_UTILIZATION.map((room, i) => {
              const val = room[heatmapMetric];
              const isGhost = heatmapMetric === 'ghostRate';
              const barColor = isGhost
                ? (val >= 30 ? '#ef4444' : val >= 15 ? '#f59e0b' : '#22c55e')
                : (val >= 70 ? '#22c55e' : val >= 50 ? '#3b82f6' : '#f59e0b');
              return (
                <motion.div key={room.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 + i * 0.03 }}
                  className="flex items-center gap-4 px-4 py-2.5">
                  <div className="w-20 text-xs font-medium text-white">{room.name}</div>
                  <div className="text-xs text-slate-600 w-10">{room.capacity}p</div>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div className="h-full rounded-full" style={{ background: barColor }}
                      initial={{ width: 0 }} animate={{ width: `${val}%` }} transition={{ delay: 0.3 + i * 0.04, duration: 0.6 }} />
                  </div>
                  <div className="text-xs font-bold w-10 text-right" style={{ color: barColor }}>{val}%</div>
                  <div className={`text-xs px-2 py-0.5 rounded-full ${
                    isGhost
                      ? val >= 30 ? 'bg-red-500/15 text-red-400' : val >= 15 ? 'bg-amber-500/15 text-amber-400' : 'bg-emerald-500/15 text-emerald-400'
                      : val >= 70 ? 'bg-emerald-500/15 text-emerald-400' : val >= 50 ? 'bg-blue-500/15 text-blue-400' : 'bg-amber-500/15 text-amber-400'
                  }`}>
                    {isGhost ? (val >= 30 ? 'High risk' : val >= 15 ? 'Moderate' : 'Good') : (val >= 70 ? 'Efficient' : val >= 50 ? 'Moderate' : 'Underused')}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Room size distribution pie */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="glass rounded-xl p-4 border border-white/8">
          <div className="text-sm font-semibold text-white mb-1">Room Size vs. Need</div>
          <div className="text-xs text-slate-500 mb-3">How well-matched are bookings?</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={SIZE_DISTRIBUTION} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {SIZE_DISTRIBUTION.map((entry, i) => (
                  <Cell key={i} fill={entry.color} fillOpacity={0.85} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: 'rgba(17,24,39,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5">
            {SIZE_DISTRIBUTION.map(s => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: s.color }} />
                <span className="text-slate-400 flex-1 truncate">{s.name}</span>
                <span className="font-bold" style={{ color: s.color }}>{s.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Team breakdown + radar */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass rounded-xl p-4 border border-white/8">
          <div className="text-sm font-semibold text-white mb-1">Team Behavior Breakdown</div>
          <div className="text-xs text-slate-500 mb-4">Which teams are ghost-booking or over-sizing?</div>
          <div className="space-y-3">
            {TEAM_DATA.map((team, i) => (
              <div key={team.team} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-white font-medium">{team.team}</span>
                  <div className="flex gap-4 text-slate-500">
                    <span><span className="text-blue-400">{team.utilization}%</span> util</span>
                    <span><span className={team.ghostRate >= 25 ? 'text-red-400' : 'text-amber-400'}>{team.ghostRate}%</span> ghost</span>
                    <span><span className={team.oversizeRate >= 40 ? 'text-red-400' : 'text-amber-400'}>{team.oversizeRate}%</span> oversize</span>
                  </div>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden flex">
                  <motion.div className="h-full bg-blue-500/70"
                    initial={{ width: 0 }} animate={{ width: `${team.utilization * 0.4}%` }} transition={{ delay: 0.45 + i * 0.05 }} />
                  <motion.div className="h-full bg-red-500/70"
                    initial={{ width: 0 }} animate={{ width: `${team.ghostRate * 0.4}%` }} transition={{ delay: 0.5 + i * 0.05 }} />
                  <motion.div className="h-full bg-amber-500/70"
                    initial={{ width: 0 }} animate={{ width: `${team.oversizeRate * 0.3}%` }} transition={{ delay: 0.55 + i * 0.05 }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="glass rounded-xl p-4 border border-white/8">
          <div className="text-sm font-semibold text-white mb-1">Workplace Health Score</div>
          <div className="text-xs text-slate-500 mb-2">Current vs. target across 6 dimensions</div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar name="Current" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
              <Radar name="Target" dataKey="target" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} strokeWidth={1.5} strokeDasharray="4 4" />
              <Legend iconType="line" iconSize={12} wrapperStyle={{ fontSize: 11, color: '#64748b' }} />
            </RadarChart>
          </ResponsiveContainer>
          <div className="mt-2 text-center">
            <div className="text-2xl font-bold text-gradient-blue">66 / 100</div>
            <div className="text-xs text-slate-500">Overall Workplace Health Score</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
