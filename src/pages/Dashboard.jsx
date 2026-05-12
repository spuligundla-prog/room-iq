import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Zap, TrendingUp, AlertTriangle, CheckCircle, Clock, Users, Leaf, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import RoomStatusChip from '../components/RoomStatusChip';
import { ROOMS, UTILIZATION_HISTORY, BOOKINGS, AI_INSIGHTS, WAITLIST } from '../data/mockData';

const FLOOR_COLORS = { available: '#22c55e', occupied: '#3b82f6', ghost: '#ef4444', releasing: '#f59e0b' };

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-lg px-3 py-2 text-xs space-y-1">
      <div className="text-white font-medium">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="flex gap-2" style={{ color: p.color }}>
          <span className="capitalize">{p.name}:</span>
          <span className="font-bold">{p.value}%</span>
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeFloor, setActiveFloor] = useState(3);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 4000);
    return () => clearInterval(id);
  }, []);

  const ghostCount = ROOMS.filter(r => r.status === 'ghost').length;
  const occupiedCount = ROOMS.filter(r => r.status === 'occupied').length;
  const availableCount = ROOMS.filter(r => r.status === 'available').length;
  const floorRooms = ROOMS.filter(r => r.floor === activeFloor);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Available Now" value={availableCount} sub="of 10 rooms" trend={-5} color="green" icon={CheckCircle} delay={0} />
        <StatCard label="Ghost Bookings" value={ghostCount} sub="active right now" trend={12} color="red" icon={Zap} delay={0.05} />
        <StatCard label="Utilization Rate" value="61%" sub="booked & occupied" trend={-8} color="blue" icon={TrendingUp} delay={0.1} />
        <StatCard label="Capacity Saved" value="4.2h" sub="this week via auto-release" trend={22} color="amber" icon={Leaf} delay={0.15} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Utilization chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="col-span-2 glass rounded-xl p-4 border border-white/8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold text-white">7-Day Utilization</div>
              <div className="text-xs text-slate-500">Booked vs. actually occupied vs. ghost</div>
            </div>
            <button onClick={() => navigate('/analytics')} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
              Full report <ArrowRight size={12} />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={UTILIZATION_HISTORY}>
              <defs>
                <linearGradient id="gBooked" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gOccupied" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gGhost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="booked" stroke="#3b82f6" fill="url(#gBooked)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="occupied" stroke="#22c55e" fill="url(#gOccupied)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="ghost" stroke="#ef4444" fill="url(#gGhost)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2 text-xs text-slate-500">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-blue-400 inline-block" /> Booked</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-emerald-400 inline-block" /> Occupied</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-red-400 inline-block" /> Ghost</span>
          </div>
        </motion.div>

        {/* AI Alert panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass rounded-xl p-4 border border-white/8 flex flex-col"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-white">AI Alerts</div>
            <button onClick={() => navigate('/ai')} className="text-xs text-blue-400 flex items-center gap-1">
              All <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-2 flex-1">
            {AI_INSIGHTS.slice(0, 3).map((insight, i) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className={`p-3 rounded-lg border cursor-pointer hover:brightness-110 transition-all ${
                  insight.type === 'critical' ? 'bg-red-500/8 border-red-500/20' :
                  insight.type === 'warning' ? 'bg-amber-500/8 border-amber-500/20' :
                  insight.type === 'success' ? 'bg-emerald-500/8 border-emerald-500/20' :
                  'bg-blue-500/8 border-blue-500/20'
                }`}
                onClick={() => navigate('/ai')}
              >
                <div className={`text-xs font-semibold mb-1 ${
                  insight.type === 'critical' ? 'text-red-400' :
                  insight.type === 'warning' ? 'text-amber-400' :
                  insight.type === 'success' ? 'text-emerald-400' : 'text-blue-400'
                }`}>{insight.title}</div>
                <div className="text-xs text-slate-500 leading-relaxed line-clamp-2">{insight.detail}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floor Map + Room List */}
      <div className="grid grid-cols-3 gap-4">
        {/* Floor selector + map */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="col-span-1 glass rounded-xl p-4 border border-white/8"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-white">Floor Map</div>
            <div className="flex gap-1">
              {[3, 4, 5].map(f => (
                <button key={f} onClick={() => setActiveFloor(f)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    activeFloor === f ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40' : 'text-slate-500 hover:text-slate-300'
                  }`}>
                  F{f}
                </button>
              ))}
            </div>
          </div>

          {/* Simple SVG floor plan */}
          <svg viewBox="0 0 100 70" className="w-full border border-white/5 rounded-lg overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
            {floorRooms.map(room => (
              <g key={room.id}>
                <rect
                  x={getFloorX(room, activeFloor)} y={getFloorY(room, activeFloor)}
                  width={getFloorW(room)} height={getFloorH(room)}
                  rx={1}
                  fill={FLOOR_COLORS[room.status] + '22'}
                  stroke={FLOOR_COLORS[room.status]}
                  strokeWidth={0.5}
                />
                <text
                  x={getFloorX(room, activeFloor) + getFloorW(room) / 2}
                  y={getFloorY(room, activeFloor) + getFloorH(room) / 2 - 1}
                  textAnchor="middle" dominantBaseline="central"
                  fill={FLOOR_COLORS[room.status]} fontSize={3} fontWeight="600"
                >{room.name}</text>
                <text
                  x={getFloorX(room, activeFloor) + getFloorW(room) / 2}
                  y={getFloorY(room, activeFloor) + getFloorH(room) / 2 + 3}
                  textAnchor="middle" dominantBaseline="central"
                  fill="rgba(255,255,255,0.3)" fontSize={2.5}
                >{room.capacity}p</text>
              </g>
            ))}
          </svg>

          <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
            {Object.entries(FLOOR_COLORS).map(([s, c]) => (
              <span key={s} className="flex items-center gap-1 capitalize">
                <span className="w-2 h-2 rounded-sm" style={{ background: c + '80', border: `1px solid ${c}` }} />
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Room list */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="col-span-2 glass rounded-xl border border-white/8 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <div className="text-sm font-semibold text-white">All Rooms — Live Status</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Updating live
            </div>
          </div>
          <div className="divide-y divide-white/5">
            {ROOMS.map((room, i) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 + i * 0.03 }}
                className="flex items-center gap-4 px-4 py-2.5 hover:bg-white/3 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg glass flex items-center justify-center text-xs font-bold text-white border border-white/5">
                  {room.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{room.name}</span>
                    <span className="text-xs text-slate-500">· {room.type}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>F{room.floor} {room.wing}</span>
                    <span className="flex items-center gap-1"><Users size={10} /> {room.capacity}</span>
                    {room.status === 'ghost' && (
                      <span className="text-red-400 font-medium flex items-center gap-1">
                        <AlertTriangle size={10} /> Ghost detected
                      </span>
                    )}
                    {room.status === 'releasing' && (
                      <span className="text-amber-400 font-medium flex items-center gap-1">
                        <Clock size={10} /> Auto-release pending
                      </span>
                    )}
                  </div>
                </div>
                <RoomStatusChip status={room.status} pulse />
                {room.status === 'available' && (
                  <button
                    onClick={() => navigate('/book')}
                    className="text-xs px-2.5 py-1 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 transition-colors"
                  >
                    Book
                  </button>
                )}
                {(room.status === 'ghost' || room.status === 'releasing') && (
                  <button
                    onClick={() => navigate('/ghost')}
                    className="text-xs px-2.5 py-1 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600/30 transition-colors"
                  >
                    Review
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Waitlist */}
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass rounded-xl p-4 border border-white/8"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm font-semibold text-white">Smart Waitlist</div>
            <div className="text-xs text-slate-500">Employees waiting for rooms — will be auto-notified on release</div>
          </div>
          <span className="text-xs px-2 py-1 bg-violet-500/15 text-violet-400 border border-violet-500/25 rounded-full">
            {WAITLIST.length} waiting
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {WAITLIST.map((w, i) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.45 + i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-lg bg-white/3 border border-white/5"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                {w.avatar}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-white">{w.user}</div>
                <div className="text-xs text-slate-500 truncate">{w.for}</div>
                <div className="text-xs text-slate-600">{w.timeSlot} · {w.since}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// Floor map helpers (simple grid layout)
function getFloorX(room, floor) {
  const positions = {
    r01: 8, r02: 30, r03: 54, r04: 8,
    r05: 8, r06: 44, r07: 8,
    r08: 8, r09: 34, r10: 8,
  };
  return positions[room.id] ?? 10;
}
function getFloorY(room, floor) {
  const positions = { r01: 8, r02: 8, r03: 8, r04: 30, r05: 8, r06: 8, r07: 36, r08: 8, r09: 8, r10: 30 };
  return positions[room.id] ?? 8;
}
function getFloorW(room) {
  const w = { r01: 18, r02: 20, r03: 26, r04: 26, r05: 32, r06: 32, r07: 66, r08: 22, r09: 26, r10: 34 };
  return w[room.id] ?? 20;
}
function getFloorH(room) {
  const h = { r01: 16, r02: 16, r03: 16, r04: 22, r05: 22, r06: 22, r07: 28, r08: 18, r09: 18, r10: 24 };
  return h[room.id] ?? 18;
}
