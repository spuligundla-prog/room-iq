import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, AlertTriangle, Clock, ChevronDown, ChevronUp,
  CheckCircle, Users, Wifi, Badge, Thermometer, Monitor,
  Bell, RefreshCw, X, MessageSquare
} from 'lucide-react';
import GhostScoreBadge from '../components/GhostScoreBadge';
import SignalBar from '../components/SignalBar';
import { BOOKINGS } from '../data/mockData';

const NUDGE_TEMPLATES = [
  'Your booking for {room} starts in 5 minutes. Still happening? Check in to keep the room.',
  'No presence detected in {room}. Is this meeting still happening? Tap to confirm or release.',
  'Final notice: {room} will be auto-released in 10 minutes unless you check in.',
];

export default function GhostDetector() {
  const [bookings, setBookings] = useState(BOOKINGS.filter(b => b.status !== 'occupied'));
  const [expanded, setExpanded] = useState(null);
  const [releasing, setReleasing] = useState(null);
  const [released, setReleased] = useState([]);
  const [showNudge, setShowNudge] = useState(null);
  const [countdown, setCountdown] = useState({});

  // countdown timers
  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(prev => {
        const next = { ...prev };
        bookings.forEach(b => {
          if (b.autoReleaseIn != null) {
            const cur = next[b.id] ?? b.autoReleaseIn * 60;
            next[b.id] = Math.max(0, cur - 1);
          }
        });
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [bookings]);

  function fmtCountdown(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function handleRelease(bookingId) {
    setReleasing(bookingId);
    setTimeout(() => {
      setReleased(r => [...r, bookingId]);
      setReleasing(null);
      setBookings(b => b.filter(bk => bk.id !== bookingId));
    }, 1800);
  }

  function handleSendNudge(booking) {
    setShowNudge(booking);
  }

  const ghostBookings = bookings.filter(b => b.status === 'ghost' || b.status === 'releasing');
  const sortedBookings = [...ghostBookings].sort((a, b) => b.ghostScore - a.ghostScore);

  return (
    <div className="space-y-6">
      {/* Header stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Ghost Detected', value: ghostBookings.filter(b => b.status === 'ghost').length, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
          { label: 'Pending Release', value: ghostBookings.filter(b => b.status === 'releasing').length, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
          { label: 'Released Today', value: released.length + 2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
          { label: 'Hours Recovered', value: `${((released.length + 2) * 1.2).toFixed(1)}h`, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
        ].map((s, i) => (
          <motion.div
            key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`rounded-xl p-4 glass border ${s.border} ${s.bg}`}
          >
            <div className="text-xs text-slate-500 mb-1">{s.label}</div>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* System status */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass rounded-xl p-4 border border-white/8 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
            <RefreshCw size={15} className="text-emerald-400 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <div>
            <div className="text-sm font-medium text-white">Ghost Detection Engine — Active</div>
            <div className="text-xs text-slate-500">Scanning 10 rooms · 5 signal sources · 500ms refresh rate</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          {['Sensors', 'Badge', 'WiFi', 'Calendar', 'AV'].map(sig => (
            <div key={sig} className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              {sig}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Ghost booking cards */}
      <div className="space-y-4">
        <div className="text-sm font-semibold text-white flex items-center gap-2">
          <Zap size={15} className="text-red-400" />
          Active Ghost Bookings
          <span className="text-xs text-slate-500 font-normal ml-1">— ranked by confidence score</span>
        </div>

        <AnimatePresence>
          {sortedBookings.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass rounded-xl p-8 border border-emerald-500/20 bg-emerald-500/5 text-center"
            >
              <CheckCircle size={32} className="text-emerald-400 mx-auto mb-3" />
              <div className="text-base font-semibold text-emerald-300">All rooms are clean!</div>
              <div className="text-sm text-slate-500 mt-1">No ghost bookings detected. All active rooms show confirmed occupancy.</div>
            </motion.div>
          )}

          {sortedBookings.map((booking, idx) => {
            const isExpanded = expanded === booking.id;
            const isReleasing = releasing === booking.id;
            const secs = countdown[booking.id];
            const autoReleaseSecs = secs != null ? secs : (booking.autoReleaseIn ?? 0) * 60;

            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: idx * 0.06 }}
                className={`glass rounded-xl border overflow-hidden ${
                  booking.ghostScore >= 75 ? 'border-red-500/25' : 'border-amber-500/25'
                }`}
              >
                {/* Header row */}
                <div
                  className="flex items-center gap-4 p-4 cursor-pointer hover:bg-white/2"
                  onClick={() => setExpanded(isExpanded ? null : booking.id)}
                >
                  {/* Avatar */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 ${
                    booking.ghostScore >= 75 ? 'bg-gradient-to-br from-red-500 to-orange-500' : 'bg-gradient-to-br from-amber-500 to-yellow-500'
                  }`}>
                    {booking.avatar}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{booking.roomName}</span>
                      <span className="text-xs text-slate-500">· {booking.title}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                      <span>{booking.organizer} · {booking.team}</span>
                      <span className="flex items-center gap-1"><Users size={10} />{booking.invited} invited, {booking.accepted} accepted</span>
                      <span className="flex items-center gap-1"><Clock size={10} />{booking.start}–{booking.end}</span>
                    </div>
                  </div>

                  {/* Ghost score + auto-release countdown */}
                  <div className="flex items-center gap-3">
                    <GhostScoreBadge score={booking.ghostScore} />
                    {booking.autoReleaseIn != null && (
                      <div className={`text-center px-2.5 py-1.5 rounded-lg border ${
                        autoReleaseSecs < 120 ? 'bg-red-500/15 border-red-500/30 text-red-400' : 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                      }`}>
                        <div className="text-xs font-mono font-bold">{fmtCountdown(autoReleaseSecs)}</div>
                        <div className="text-xs opacity-70">auto-release</div>
                      </div>
                    )}
                    {isExpanded ? <ChevronUp size={14} className="text-slate-500" /> : <ChevronDown size={14} className="text-slate-500" />}
                  </div>
                </div>

                {/* Signal bars */}
                <div className={`px-4 pb-3 ${!isExpanded ? '' : ''}`}>
                  <div className="text-xs text-slate-600 mb-2 font-medium">Presence Signals</div>
                  <SignalBar signals={booking.signals} />
                </div>

                {/* Expanded detail */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 space-y-4 border-t border-white/5 pt-4">
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div className="p-3 rounded-lg bg-white/3 border border-white/5">
                            <div className="text-slate-500 mb-1">Meeting Details</div>
                            <div className="text-white font-medium">{booking.title}</div>
                            <div className="text-slate-400 mt-1">{booking.start}–{booking.end} · Floor {booking.floor}</div>
                            <div className="text-slate-400">{booking.capacity}-person room</div>
                          </div>
                          <div className="p-3 rounded-lg bg-white/3 border border-white/5">
                            <div className="text-slate-500 mb-1">Attendance</div>
                            <div className="space-y-1">
                              <div className="flex justify-between"><span className="text-slate-400">Invited</span><span className="text-white">{booking.invited}</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">Accepted</span><span className="text-emerald-400">{booking.accepted}</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">Declined</span><span className="text-red-400">{booking.declined}</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">No response</span><span className="text-slate-400">{booking.noResponse}</span></div>
                            </div>
                          </div>
                          <div className="p-3 rounded-lg bg-white/3 border border-white/5">
                            <div className="text-slate-500 mb-1">AI Assessment</div>
                            <div className="space-y-1">
                              <div className="flex justify-between"><span className="text-slate-400">Ghost confidence</span><span className="text-red-400 font-bold">{booking.ghostScore}%</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">No-show risk</span><span className="text-amber-400">{booking.noShowRisk}%</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">Nudges sent</span><span className="text-blue-400">{booking.nudgeSent}</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">Predicted attend.</span><span className="text-violet-400">{booking.predictedAttendance}</span></div>
                            </div>
                          </div>
                        </div>

                        {/* Nudge history */}
                        {booking.nudgeSent > 0 && (
                          <div>
                            <div className="text-xs text-slate-500 mb-2 font-medium">Nudge History</div>
                            <div className="space-y-1.5">
                              {NUDGE_TEMPLATES.slice(0, booking.nudgeSent).map((tmpl, i) => (
                                <div key={i} className="flex items-start gap-2 text-xs">
                                  <MessageSquare size={11} className="text-blue-400 mt-0.5 flex-shrink-0" />
                                  <span className="text-slate-400">{tmpl.replace('{room}', booking.roomName)}</span>
                                  <span className="ml-auto text-slate-600 flex-shrink-0">{i === 0 ? 'T-5m' : i === 1 ? 'T+2m' : 'T+8m'}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action buttons */}
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleSendNudge(booking)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 text-xs font-medium transition-all"
                          >
                            <Bell size={13} /> Send Nudge
                          </button>
                          <button
                            onClick={() => handleRelease(booking.id)}
                            disabled={isReleasing}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600/30 text-xs font-medium transition-all disabled:opacity-50"
                          >
                            {isReleasing ? (
                              <><RefreshCw size={13} className="animate-spin" /> Releasing...</>
                            ) : (
                              <><Zap size={13} /> Release Room Now</>
                            )}
                          </button>
                          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 text-slate-400 border border-white/10 hover:bg-white/8 text-xs font-medium transition-all ml-auto">
                            <X size={13} /> Mark as Occupied
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Nudge modal */}
      <AnimatePresence>
        {showNudge && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowNudge(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
              className="glass rounded-2xl p-6 border border-blue-500/30 max-w-sm w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
                  <Bell size={18} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Send Nudge</div>
                  <div className="text-xs text-slate-500">Push notification to {showNudge.organizer}</div>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white/3 border border-white/5 text-sm text-slate-300 mb-4">
                {NUDGE_TEMPLATES[Math.min(showNudge.nudgeSent, 2)].replace('{room}', showNudge.roomName)}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowNudge(null)} className="flex-1 py-2.5 rounded-lg bg-white/5 text-slate-400 border border-white/10 text-sm">Cancel</button>
                <button
                  onClick={() => {
                    setBookings(bks => bks.map(b => b.id === showNudge.id ? { ...b, nudgeSent: b.nudgeSent + 1 } : b));
                    setShowNudge(null);
                  }}
                  className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium"
                >
                  Send Nudge
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Released rooms notification */}
      <AnimatePresence>
        {released.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-6 right-6 glass rounded-xl p-4 border border-emerald-500/30 bg-emerald-500/10 flex items-center gap-3 max-w-sm"
          >
            <CheckCircle size={18} className="text-emerald-400 flex-shrink-0" />
            <div className="text-sm text-emerald-300">
              <strong>{released.length} room{released.length > 1 ? 's' : ''}</strong> released and made available to the waitlist.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
