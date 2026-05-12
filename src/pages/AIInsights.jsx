import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Zap, AlertTriangle, TrendingUp, Leaf,
  ChevronRight, Clock, Users, BarChart3, RefreshCw,
  CheckCircle, Settings, Play, Pause, Brain
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const PREDICTIONS = [
  { hour: '11am', demand: 88, capacity: 100, available: 2 },
  { hour: '12pm', demand: 62, capacity: 100, available: 4 },
  { hour: '1pm', demand: 51, capacity: 100, available: 5 },
  { hour: '2pm', demand: 94, capacity: 100, available: 1 },
  { hour: '3pm', demand: 97, capacity: 100, available: 0 },
  { hour: '4pm', demand: 71, capacity: 100, available: 3 },
  { hour: '5pm', demand: 34, capacity: 100, available: 7 },
];

const BEHAVIORAL_INSIGHTS = [
  {
    id: 'b1', user: 'Sam Rivera', avatar: 'SR', team: 'Engineering',
    insight: 'Books 12-person rooms 3.2× per week for solo work. Highest individual waste contributor.',
    score: 24, trend: 'down', action: 'Send right-sizing guide',
    badges: ['Top Ghost Booker', 'Oversize ×3.2'],
  },
  {
    id: 'b2', user: 'Chris Wells', avatar: 'CW', team: 'Finance',
    insight: 'Cancels 62% of bookings within 10 min of start time. Nudge-to-cancel pattern emerging.',
    score: 41, trend: 'up', action: 'Enroll in Smart Booking',
    badges: ['62% Late Cancel', 'Improving'],
  },
  {
    id: 'b3', user: 'Riley Chan', avatar: 'RC', team: 'HR',
    insight: 'Consistent ghost booker on Tuesdays. WiFi absence 100% of 8 Tuesday bookings.',
    score: 18, trend: 'stable', action: 'Auto-block Tuesdays',
    badges: ['Pattern Detected', 'Tuesday Ghost'],
  },
];

const AUTOMATION_RULES = [
  { id: 'ar1', name: 'Ghost Auto-Release', desc: 'Release room if ghost score > 85% and no check-in after T+10', active: true, triggers: 12, saved: '4.2h' },
  { id: 'ar2', name: 'Smart Nudge Cascade', desc: 'Send 3-tier nudge chain at T-5, T+0, T+10 for high-risk bookings', active: true, triggers: 34, saved: '8.1h' },
  { id: 'ar3', name: 'Waitlist Auto-Notify', desc: 'Alert waitlist members within 30s of room release', active: true, triggers: 7, saved: '0.8h' },
  { id: 'ar4', name: 'Peak Demand Pre-Hold', desc: 'Reserve 1 room buffer during predicted 90%+ demand windows', active: false, triggers: 0, saved: '0h' },
  { id: 'ar5', name: 'Oversize Block', desc: 'Require confirmation when booking >3× needed capacity', active: false, triggers: 0, saved: '0h' },
];

const RECOMMENDATIONS = [
  {
    id: 'r1', priority: 'critical', category: 'Ghost Reduction',
    title: 'Enable hard check-in for bookings > 8 people',
    detail: 'Rooms with 8+ capacity have 2.4× ghost rate. Requiring physical badge check-in (not just nudge) would reduce ghost rate by ~40%.',
    impact: '+22% utilization', effort: 'Low', confidence: 94,
  },
  {
    id: 'r2', priority: 'high', category: 'Right-Sizing',
    title: 'Cap Gradient room (20p) bookings to meetings with 12+ invites',
    detail: 'Gradient has 41% ghost rate and is booked solo 4 times/week. Policy cap would free it for 3+ group events that currently can\'t find space.',
    impact: '+35% Gradient utilization', effort: 'Medium', confidence: 88,
  },
  {
    id: 'r3', priority: 'medium', category: 'Behavioral',
    title: 'Launch right-sizing nudge for Engineering team',
    detail: 'Engineering has the highest oversizing rate (2.8×). Team-specific AI guide has reduced oversize 31% in pilot teams.',
    impact: '-28% ghost rate for Eng', effort: 'Low', confidence: 79,
  },
  {
    id: 'r4', priority: 'medium', category: 'Predictive',
    title: 'Create 2pm–4pm booking surge warning',
    detail: 'Demand forecasts show 92-97% saturation 2-4pm Mon/Wed/Thu. Proactive comms could shift 15% of bookings to quieter windows.',
    impact: '+18% distributed util', effort: 'Low', confidence: 86,
  },
];

const PRIORITY_COLOR = {
  critical: { bg: 'bg-red-500/10', border: 'border-red-500/25', badge: 'bg-red-500/20 text-red-400', text: 'text-red-400' },
  high:     { bg: 'bg-amber-500/10', border: 'border-amber-500/25', badge: 'bg-amber-500/20 text-amber-400', text: 'text-amber-400' },
  medium:   { bg: 'bg-blue-500/10', border: 'border-blue-500/25', badge: 'bg-blue-500/20 text-blue-400', text: 'text-blue-400' },
};

export default function AIInsights() {
  const [automations, setAutomations] = useState(AUTOMATION_RULES);
  const [activeTab, setActiveTab] = useState('recommendations');
  const [implemented, setImplemented] = useState([]);

  function toggleRule(id) {
    setAutomations(rules => rules.map(r => r.id === id ? { ...r, active: !r.active } : r));
  }

  return (
    <div className="space-y-6">
      {/* AI Engine header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-xl p-5 border border-violet-500/25 bg-gradient-to-r from-violet-500/8 to-blue-500/5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
              <Brain size={22} className="text-violet-400" />
            </div>
            <div>
              <div className="text-base font-bold text-white flex items-center gap-2">
                RoomIQ AI Engine
                <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 rounded-full">Active</span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Processing 10 rooms · 5 signal types · 847 historical bookings · 6 ML models running
              </div>
            </div>
          </div>
          <div className="text-right text-xs text-slate-500">
            <div className="text-emerald-400 font-medium text-sm">↑ 22% efficiency gain</div>
            <div>vs. no-AI baseline this week</div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-4">
          {[
            { label: 'Ghost Confidence Accuracy', value: '92%' },
            { label: 'Right-size Recommendations Accepted', value: '61%' },
            { label: 'Auto-releases Executed', value: '8 today' },
            { label: 'Capacity Hours Recovered', value: '4.2h' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-lg font-bold text-violet-300">{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Demand prediction chart */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass rounded-xl p-4 border border-white/8">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm font-semibold text-white">Demand Forecast — Remaining Today</div>
            <div className="text-xs text-slate-500">ML prediction based on historical patterns + calendar data</div>
          </div>
          <div className="flex items-center gap-2 text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 rounded-lg">
            <Sparkles size={12} /> AI Forecast · 89% accuracy
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={PREDICTIONS}>
            <defs>
              <linearGradient id="demFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
            <Tooltip
              formatter={(v, n) => [n === 'available' ? `${v} rooms` : `${v}%`, n]}
              contentStyle={{ background: 'rgba(17,24,39,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 11 }}
            />
            <Area type="monotone" dataKey="demand" name="Predicted demand" stroke="#a78bfa" fill="url(#demFill)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="available" name="available" stroke="#22c55e" strokeWidth={1.5} dot={{ fill: '#22c55e', r: 3 }} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-2 p-3 rounded-lg bg-red-500/8 border border-red-500/20 text-xs text-red-400 flex items-center gap-2">
          <AlertTriangle size={12} />
          <strong>Warning:</strong> 97% predicted demand at 3pm — 0 rooms will be available. 6 employees currently on waitlist for that slot.
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white/5 rounded-lg p-1 w-fit">
        {[
          { id: 'recommendations', label: 'Recommendations' },
          { id: 'behavioral', label: 'User Behavior' },
          { id: 'automations', label: 'Automations' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-md text-xs font-medium transition-all ${
              activeTab === tab.id ? 'bg-blue-600/30 text-blue-300' : 'text-slate-500 hover:text-slate-300'
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Recommendations tab */}
      <AnimatePresence mode="wait">
        {activeTab === 'recommendations' && (
          <motion.div key="rec" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            {RECOMMENDATIONS.map((rec, i) => {
              const c = PRIORITY_COLOR[rec.priority];
              const isImpl = implemented.includes(rec.id);
              return (
                <motion.div key={rec.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                  className={`glass rounded-xl p-4 border ${c.border} ${c.bg}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.badge}`}>{rec.priority.toUpperCase()}</span>
                        <span className="text-xs text-slate-600">{rec.category}</span>
                        <span className="ml-auto text-xs text-slate-500">Confidence: <span className="text-violet-400 font-bold">{rec.confidence}%</span></span>
                      </div>
                      <div className="text-sm font-semibold text-white mb-1.5">{rec.title}</div>
                      <div className="text-xs text-slate-400 leading-relaxed mb-3">{rec.detail}</div>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-emerald-400 font-medium flex items-center gap-1"><TrendingUp size={11} /> {rec.impact}</span>
                        <span className="text-slate-500">Effort: <span className="text-white">{rec.effort}</span></span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {isImpl ? (
                        <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs border border-emerald-500/25">
                          <CheckCircle size={12} /> Implemented
                        </div>
                      ) : (
                        <button
                          onClick={() => setImplemented(d => [...d, rec.id])}
                          className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all hover:brightness-110 ${c.badge} ${c.border}`}
                        >
                          Implement
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {activeTab === 'behavioral' && (
          <motion.div key="beh" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            <div className="text-xs text-slate-500 p-3 rounded-lg bg-white/3 border border-white/5">
              🔒 Individual behavioral data is anonymized in aggregate view. User-level data only accessible to Facilities Managers and HR. Shown here for demo purposes.
            </div>
            {BEHAVIORAL_INSIGHTS.map((user, i) => (
              <motion.div key={user.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-4 border border-white/8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                    {user.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-white">{user.user}</span>
                      <span className="text-xs text-slate-500">· {user.team}</span>
                      {user.badges.map(b => (
                        <span key={b} className="text-xs px-1.5 py-0.5 bg-white/5 border border-white/10 text-slate-400 rounded">{b}</span>
                      ))}
                    </div>
                    <div className="text-xs text-slate-400 mb-3">{user.insight}</div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="text-xs text-slate-500 mb-1">Workplace Responsibility Score</div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: user.score < 30 ? '#ef4444' : user.score < 60 ? '#f59e0b' : '#22c55e' }}
                            initial={{ width: 0 }} animate={{ width: `${user.score}%` }} transition={{ delay: 0.4 + i * 0.1 }}
                          />
                        </div>
                        <div className="text-xs mt-0.5 font-bold" style={{ color: user.score < 30 ? '#ef4444' : user.score < 60 ? '#f59e0b' : '#22c55e' }}>{user.score}/100</div>
                      </div>
                      <button className="px-3 py-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-medium hover:bg-blue-600/30 transition-all whitespace-nowrap">
                        {user.action}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'automations' && (
          <motion.div key="auto" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            <div className="text-xs text-slate-500 mb-2">Configure which AI-powered automation rules are active. Inactive rules run in simulation mode and log what they would have done.</div>
            {automations.map((rule, i) => (
              <motion.div key={rule.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className={`glass rounded-xl p-4 border transition-all ${rule.active ? 'border-emerald-500/20' : 'border-white/8'}`}>
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`mt-0.5 w-10 h-6 rounded-full border flex-shrink-0 relative transition-all duration-200 ${
                      rule.active ? 'bg-emerald-500/30 border-emerald-500/50' : 'bg-white/8 border-white/15'
                    }`}
                  >
                    <motion.div
                      className={`absolute top-0.5 w-5 h-5 rounded-full ${rule.active ? 'bg-emerald-400' : 'bg-slate-600'}`}
                      animate={{ left: rule.active ? '18px' : '2px' }}
                      transition={{ duration: 0.15 }}
                    />
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-medium text-white">{rule.name}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${rule.active ? 'bg-emerald-500/15 text-emerald-400' : 'bg-white/5 text-slate-500'}`}>
                        {rule.active ? 'Active' : 'Simulation'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mb-2">{rule.desc}</div>
                    {rule.active && (
                      <div className="flex gap-4 text-xs text-slate-500">
                        <span><span className="text-white font-medium">{rule.triggers}</span> triggered this week</span>
                        <span><span className="text-emerald-400 font-medium">{rule.saved}</span> capacity saved</span>
                      </div>
                    )}
                  </div>
                  <Settings size={14} className="text-slate-600 hover:text-slate-400 cursor-pointer flex-shrink-0" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
