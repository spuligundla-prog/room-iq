import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Clock, Calendar, Sparkles, AlertTriangle, CheckCircle,
  Video, MapPin, ChevronRight, ArrowRight, Zap, Star, Leaf
} from 'lucide-react';
import { ROOMS, USER_PROFILE } from '../data/mockData';

const STEPS = ['Meeting Details', 'AI Recommendation', 'Confirm'];

const DUMMY_SUGGESTIONS = [
  { id: 'r01', name: 'Atlas', floor: 3, wing: 'North', capacity: 2, type: 'Focus Pod', score: 98, why: 'Perfect fit for 2 attendees. Same floor as you.', amenities: ['Display','Whiteboard'], distance: '45s walk', sustainScore: 96 },
  { id: 'r08', name: 'Horizon', floor: 5, wing: 'North', capacity: 4, type: 'Small Huddle', score: 84, why: 'Slight oversize but has conference phone you requested.', amenities: ['TV','Whiteboard'], distance: '2 min walk', sustainScore: 78 },
  { id: 'r02', name: 'Beacon', floor: 3, wing: 'North', capacity: 4, type: 'Small Huddle', score: 81, why: 'Same floor, available right after a release.', amenities: ['TV','Whiteboard'], distance: '30s walk', sustainScore: 82 },
];

const LARGE_ROOM_SUGGESTIONS = [
  { id: 'r05', name: 'Eclipse', floor: 4, capacity: 12, score: 72, why: '12-person room for 2 people — very oversized. Consider Focus Pod.', oversized: true },
  { id: 'r06', name: 'Flare', floor: 4, capacity: 14, score: 65, why: '14-person room for 2 people — extremely oversized.', oversized: true },
];

export default function BookRoom() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: '', attendees: '', date: 'Today', startTime: '11:00', endTime: '12:00',
    floor: 'any', amenities: [], virtual: false,
  });
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showVirtualNudge, setShowVirtualNudge] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [showOversizeWarning, setShowOversizeWarning] = useState(false);

  const attendeeCount = parseInt(form.attendees) || 0;
  const isOversize = selectedRoom && selectedRoom.capacity > attendeeCount * 2;

  const noShowRisk = attendeeCount <= 2 ? 34 : attendeeCount <= 4 ? 18 : 12;
  const predictedActual = Math.max(1, Math.round(attendeeCount * (1 - noShowRisk / 100)));

  function handleNext() {
    if (step === 0 && attendeeCount <= 2) setShowVirtualNudge(true);
    else goNext();
  }
  function goNext() {
    setShowVirtualNudge(false);
    setStep(s => Math.min(s + 1, 2));
  }
  function handleSelectRoom(room) {
    setSelectedRoom(room);
    if (room.oversized) setShowOversizeWarning(true);
    else { setShowOversizeWarning(false); setStep(2); }
  }
  function handleConfirm() {
    setConfirmed(true);
  }

  if (confirmed) return <ConfirmationScreen booking={{ ...form, room: selectedRoom, noShowRisk, predictedActual }} onReset={() => { setConfirmed(false); setStep(0); setSelectedRoom(null); setForm({ title: '', attendees: '', date: 'Today', startTime: '11:00', endTime: '12:00', floor: 'any', amenities: [], virtual: false }); }} />;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-8">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              i === step ? 'bg-blue-600/25 text-blue-300 border border-blue-500/40' :
              i < step ? 'text-emerald-400' : 'text-slate-600'
            }`}>
              {i < step ? <CheckCircle size={13} /> : <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-xs">{i+1}</span>}
              {s}
            </div>
            {i < STEPS.length - 1 && <ChevronRight size={14} className="text-slate-700 mx-1" />}
          </div>
        ))}
      </div>

      {/* Step 0: Details */}
      {step === 0 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <div className="glass rounded-xl p-6 border border-white/8 space-y-5">
            <div>
              <div className="text-lg font-semibold text-white mb-1">What's the meeting?</div>
              <div className="text-xs text-slate-500">RoomIQ will analyze your details to find the perfect room.</div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Meeting Title</label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-white/8 transition-all"
                  placeholder="e.g. Product Roadmap Review"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block font-medium">Attendees (invited)</label>
                  <div className="relative">
                    <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="number" min={1} max={50}
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-all"
                      placeholder="How many people?"
                      value={form.attendees}
                      onChange={e => setForm(f => ({ ...f, attendees: e.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block font-medium">Date</label>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
                    value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                  >
                    <option value="Today">Today — Mon May 11</option>
                    <option value="Tomorrow">Tomorrow — Tue May 12</option>
                    <option value="Wed">Wednesday May 13</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block font-medium">Start Time</label>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <select
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
                      value={form.startTime} onChange={e => setForm(f => ({ ...f, startTime: e.target.value }))}
                    >
                      {['09:00','09:30','10:00','10:30','11:00','11:30','12:00','13:00','14:00','14:30','15:00','15:30','16:00'].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block font-medium">End Time</label>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
                    value={form.endTime} onChange={e => setForm(f => ({ ...f, endTime: e.target.value }))}
                  >
                    {['09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','14:00','15:00','16:00','17:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Preferred Floor</label>
                <div className="flex gap-2">
                  {['any','3','4','5'].map(f => (
                    <button key={f} onClick={() => setForm(ff => ({ ...ff, floor: f }))}
                      className={`px-4 py-2 rounded-lg text-xs font-medium transition-all border ${
                        form.floor === f ? 'bg-blue-600/25 text-blue-300 border-blue-500/40' : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20'
                      }`}>
                      {f === 'any' ? 'Any Floor' : `Floor ${f}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* AI pre-analysis */}
            {attendeeCount > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="rounded-lg bg-violet-500/8 border border-violet-500/20 p-3 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs text-violet-400 font-medium">
                  <Sparkles size={13} /> AI Pre-Analysis
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Invited attendees</span><span className="text-white font-medium">{attendeeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Predicted actual attendance</span><span className="text-emerald-400 font-medium">{predictedActual}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>No-show risk</span>
                    <span className={`font-medium ${noShowRisk > 30 ? 'text-red-400' : noShowRisk > 15 ? 'text-amber-400' : 'text-emerald-400'}`}>{noShowRisk}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Recommended room size</span>
                    <span className="text-blue-400 font-medium">{predictedActual}–{attendeeCount} person</span>
                  </div>
                </div>
              </motion.div>
            )}

            <button
              onClick={handleNext}
              disabled={!form.title || !form.attendees}
              className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-sm font-semibold text-white transition-all flex items-center justify-center gap-2"
            >
              <Sparkles size={15} /> Find Smart Room Recommendations
            </button>
          </div>

          {/* Virtual nudge modal */}
          <AnimatePresence>
            {showVirtualNudge && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                onClick={() => setShowVirtualNudge(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                  className="glass rounded-2xl p-6 border border-white/10 max-w-sm w-full"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center mb-4">
                    <Video size={22} className="text-violet-400" />
                  </div>
                  <div className="text-base font-semibold text-white mb-2">Consider going virtual?</div>
                  <div className="text-sm text-slate-400 leading-relaxed mb-4">
                    For a {attendeeCount}-person meeting, a video call is just as effective — and frees up physical rooms for larger groups that actually need them.
                  </div>
                  <div className="text-xs text-slate-500 mb-4 p-2.5 rounded-lg bg-white/3 border border-white/5">
                    💡 Teams with ≤2 attendees who switch to virtual reduce ghost bookings by 40% and improve overall room availability for the office.
                  </div>
                  <div className="flex gap-3">
                    <button onClick={goNext} className="flex-1 py-2.5 rounded-lg bg-white/5 hover:bg-white/8 text-sm text-slate-300 border border-white/10">
                      I still need a room
                    </button>
                    <button
                      onClick={() => { setForm(f => ({ ...f, virtual: true })); goNext(); }}
                      className="flex-1 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm text-white font-medium flex items-center justify-center gap-1.5"
                    >
                      <Video size={14} /> Go Virtual
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Step 1: AI Recommendations */}
      {step === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div className="glass rounded-xl p-4 border border-violet-500/20 bg-violet-500/5">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={15} className="text-violet-400" />
              <span className="text-sm font-semibold text-violet-300">AI Room Recommendations</span>
              <span className="ml-auto text-xs text-slate-500">Based on {attendeeCount} invited → ~{predictedActual} expected</span>
            </div>
            <div className="text-xs text-slate-400">
              Ranked by fit score combining: room size match, location, amenities, historical occupancy, and sustainability impact.
            </div>
          </div>

          {/* Right-sized recommendations */}
          <div className="space-y-3">
            <div className="text-xs text-slate-500 uppercase tracking-wider font-medium flex items-center gap-2">
              <CheckCircle size={11} className="text-emerald-400" /> Right-sized for your meeting
            </div>
            {DUMMY_SUGGESTIONS.map((room, i) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                onClick={() => handleSelectRoom(room)}
                className="glass rounded-xl p-4 border border-white/8 hover:border-blue-500/30 cursor-pointer transition-all group hover:bg-blue-500/5"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-white">{room.name}</span>
                      {i === 0 && <span className="text-xs px-2 py-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 rounded-full flex items-center gap-1"><Star size={10} /> Best Match</span>}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Floor {room.floor} · {room.wing} · {room.type} · {room.capacity}-person</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-blue-400">{room.score}</div>
                    <div className="text-xs text-slate-600">fit score</div>
                  </div>
                </div>

                <div className="text-xs text-slate-400 mb-3 bg-white/3 rounded-lg px-3 py-2 border border-white/5">
                  💡 {room.why}
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><MapPin size={10} /> {room.distance}</span>
                  <span className="flex items-center gap-1"><Leaf size={10} className="text-emerald-500" /> Sustain: {room.sustainScore}</span>
                  {room.amenities.map(a => (
                    <span key={a} className="px-1.5 py-0.5 bg-white/5 rounded text-slate-500">{a}</span>
                  ))}
                  <ArrowRight size={12} className="ml-auto text-slate-700 group-hover:text-blue-400 transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Oversized options (collapsed) */}
          <details className="group">
            <summary className="text-xs text-slate-500 uppercase tracking-wider font-medium flex items-center gap-2 cursor-pointer list-none py-2">
              <AlertTriangle size={11} className="text-amber-400" /> Show oversized options (not recommended)
              <ChevronRight size={11} className="group-open:rotate-90 transition-transform" />
            </summary>
            <div className="space-y-2 mt-2">
              {LARGE_ROOM_SUGGESTIONS.map(room => (
                <motion.div
                  key={room.id}
                  onClick={() => handleSelectRoom(room)}
                  className="glass rounded-xl p-4 border border-amber-500/20 hover:border-amber-500/40 cursor-pointer transition-all bg-amber-500/3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-white">{room.name}</span>
                      <span className="ml-2 text-xs text-amber-400">{room.capacity}-person room</span>
                    </div>
                    <AlertTriangle size={14} className="text-amber-400" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{room.why}</div>
                </motion.div>
              ))}
            </div>
          </details>

          {/* Oversize warning modal */}
          <AnimatePresence>
            {showOversizeWarning && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              >
                <motion.div
                  initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                  className="glass rounded-2xl p-6 border border-amber-500/30 max-w-sm w-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center mb-4">
                    <AlertTriangle size={22} className="text-amber-400" />
                  </div>
                  <div className="text-base font-semibold text-white mb-2">Oversized Room Warning</div>
                  <div className="text-sm text-slate-400 mb-4">
                    You're booking a <strong className="text-white">{selectedRoom?.capacity}-person room</strong> for <strong className="text-white">{attendeeCount} people</strong>. This leaves {selectedRoom?.capacity - attendeeCount} seats unused and prevents larger teams from accessing it.
                  </div>
                  <div className="text-xs text-slate-500 mb-4 p-3 rounded-lg bg-amber-500/8 border border-amber-500/20">
                    ⚡ Your workplace sustainability score will decrease by ~12 points. Over-booking large rooms accounts for 31% of office waste.
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => { setShowOversizeWarning(false); setSelectedRoom(null); }} className="flex-1 py-2.5 rounded-lg bg-white/5 text-sm text-slate-300 border border-white/10">
                      Go back
                    </button>
                    <button onClick={() => { setShowOversizeWarning(false); setStep(2); }} className="flex-1 py-2.5 rounded-lg bg-amber-600/50 hover:bg-amber-600/70 text-sm text-amber-200 font-medium">
                      Book anyway
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Step 2: Confirm */}
      {step === 2 && selectedRoom && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div className="glass rounded-xl p-5 border border-white/8">
            <div className="text-sm font-semibold text-white mb-4">Booking Summary</div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white/3 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/30 to-violet-500/30 border border-blue-500/30 flex items-center justify-center text-lg font-bold text-white">
                  {selectedRoom.name[0]}
                </div>
                <div>
                  <div className="text-base font-bold text-white">{selectedRoom.name}</div>
                  <div className="text-xs text-slate-400">Floor {selectedRoom.floor} · {selectedRoom.type} · {selectedRoom.capacity}-person</div>
                </div>
                <div className="ml-auto text-sm font-bold text-blue-400">Match: {selectedRoom.score}</div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  ['Meeting', form.title],
                  ['Date', form.date],
                  ['Time', `${form.startTime} – ${form.endTime}`],
                  ['Attendees', `${attendeeCount} invited, ~${predictedActual} expected`],
                ].map(([k, v]) => (
                  <div key={k} className="p-2.5 rounded-lg bg-white/3 border border-white/5">
                    <div className="text-xs text-slate-500 mb-0.5">{k}</div>
                    <div className="text-sm text-white font-medium">{v}</div>
                  </div>
                ))}
              </div>

              <div className={`p-3 rounded-lg border text-xs ${
                noShowRisk > 30 ? 'bg-amber-500/8 border-amber-500/20 text-amber-400' : 'bg-emerald-500/8 border-emerald-500/20 text-emerald-400'
              }`}>
                <div className="font-medium mb-1">No-show risk: {noShowRisk}%</div>
                <div className="text-slate-400">
                  {noShowRisk > 30
                    ? 'Moderate risk. You\'ll receive a check-in reminder 5 minutes before. Room will auto-release if no presence detected.'
                    : 'Low risk. Room will be reserved firmly. Passive check-in monitoring will confirm occupancy.'}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-violet-500/8 border border-violet-500/20 text-xs">
                <div className="text-violet-400 font-medium mb-1">🌱 Sustainability Score</div>
                <div className="text-slate-400">Booking {selectedRoom.name} ({selectedRoom.capacity}p for {attendeeCount}p) has a sustainability score of <span className="text-emerald-400 font-bold">{selectedRoom.sustainScore ?? 82}/100</span>. Carbon-equivalent: ~0.3kg CO₂ saved vs. next larger option.</div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-lg bg-white/5 text-slate-300 border border-white/10 text-sm hover:bg-white/8">
              ← Change Room
            </button>
            <button onClick={handleConfirm} className="flex-2 flex-1 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all glow-blue">
              <CheckCircle size={15} /> Confirm Booking
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function ConfirmationScreen({ booking, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto text-center py-12"
    >
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6 glow-green"
      >
        <CheckCircle size={36} className="text-emerald-400" />
      </motion.div>
      <div className="text-2xl font-bold text-white mb-2">Room Booked!</div>
      <div className="text-slate-400 mb-6">
        <strong className="text-white">{booking.room?.name}</strong> is reserved for <strong className="text-white">{booking.title}</strong> at {booking.startTime}.
      </div>
      <div className="glass rounded-xl p-4 border border-white/8 mb-6 text-left space-y-2 text-sm">
        <div className="flex justify-between"><span className="text-slate-500">QR Check-in code</span><span className="text-blue-400 font-mono font-bold">RQ-{Math.random().toString(36).slice(2,7).toUpperCase()}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">No-show protection</span><span className="text-emerald-400">Active · 5-min nudge</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Auto-release trigger</span><span className="text-amber-400">If no check-in by T+10</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Calendar sync</span><span className="text-blue-400">Google Cal invite sent</span></div>
      </div>
      <button onClick={onReset} className="w-full py-3 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 text-sm hover:bg-blue-600/30">
        Book Another Room
      </button>
    </motion.div>
  );
}
