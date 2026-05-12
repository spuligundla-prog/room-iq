import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calendar, Zap, BarChart3, Users,
  Bell, Settings, ChevronRight, Wifi, Activity
} from 'lucide-react';

const NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', badge: null },
  { to: '/book', icon: Calendar, label: 'Book a Room', badge: null },
  { to: '/ghost', icon: Zap, label: 'Ghost Detector', badge: 3 },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', badge: null },
  { to: '/ai', icon: Activity, label: 'AI Insights', badge: 4 },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#080d1a' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col h-full glass-dark border-r border-white/5">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center glow-blue">
              <Wifi size={15} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-white text-sm tracking-wide">RoomIQ</div>
              <div className="text-xs text-slate-500">Workplace Intelligence</div>
            </div>
          </div>
        </div>

        {/* Live indicator */}
        <div className="mx-4 mt-3 mb-1 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">Live monitoring active</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto scrollbar-thin">
          {NAV.map(({ to, icon: Icon, label, badge }) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {({ isActive }) => (
                <motion.div
                  whileHover={{ x: 2 }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 group ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'} />
                  <span className="text-sm font-medium flex-1">{label}</span>
                  {badge && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-blue-500/30 text-blue-300' : 'bg-red-500/20 text-red-400'
                    }`}>{badge}</span>
                  )}
                  {isActive && <ChevronRight size={12} className="text-blue-500" />}
                </motion.div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white">
              AM
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Alex Morgan</div>
              <div className="text-xs text-slate-500 truncate">Product · Floor 3</div>
            </div>
            <Settings size={14} className="text-slate-600 hover:text-slate-400" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-3 border-b border-white/5 glass-dark flex-shrink-0">
          <div>
            <h1 className="text-base font-semibold text-white">{getPageTitle(location.pathname)}</h1>
            <p className="text-xs text-slate-500">Monday, May 11, 2026 · 10:14 AM</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-slate-400">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              <span>Floor 3, 4, 5 monitored</span>
            </div>
            <button className="relative p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
              <Bell size={16} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function getPageTitle(path) {
  const titles = {
    '/': 'Workspace Overview',
    '/book': 'Smart Room Booking',
    '/ghost': 'Ghost Booking Detector',
    '/analytics': 'Utilization Analytics',
    '/ai': 'AI Operations Center',
  };
  return titles[path] || 'RoomIQ';
}
