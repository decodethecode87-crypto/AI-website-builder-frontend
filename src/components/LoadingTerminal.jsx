import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LOG_STEPS = [
  { delay: 0,    icon: '🧠', text: 'Connecting to Groq AI (llama-3.3-70b)...',    color: 'text-blue-400' },
  { delay: 800,  icon: '📡', text: 'Sending your prompt to the AI engine...',       color: 'text-cyan-400' },
  { delay: 2000, icon: '⚡', text: 'AI is architecting your component structure...',color: 'text-purple-400' },
  { delay: 4500, icon: '🎨', text: 'Generating Navbar.jsx with glassmorphism...',   color: 'text-emerald-400' },
  { delay: 6000, icon: '🚀', text: 'Generating Hero.jsx with gradient effects...',  color: 'text-yellow-400' },
  { delay: 7500, icon: '✨', text: 'Generating Features.jsx & Footer.jsx...',       color: 'text-pink-400' },
  { delay: 9000, icon: '🎁', text: 'Injecting Tailwind styles & animations...',     color: 'text-blue-300' },
  { delay: 11000,icon: '📦', text: 'Packaging project into ZIP archive...',         color: 'text-orange-400' },
  { delay: 13000,icon: '✅', text: 'Finalizing download...',                         color: 'text-green-400' },
];

const LoadingTerminal = () => {
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timers = [];

    LOG_STEPS.forEach((step, i) => {
      const t = setTimeout(() => {
        setVisibleLogs((prev) => [...prev, step]);
        setProgress(Math.round(((i + 1) / LOG_STEPS.length) * 100));
      }, step.delay);
      timers.push(t);
    });

    // Animate progress bar smoothly
    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + 0.4, 95));
    }, 200);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(progressInterval);
      setVisibleLogs([]);
      setProgress(0);
    };
  }, []);

  return (
    <div className="max-w-3xl mx-auto text-left">
      <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/8 bg-white/3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-slate-500 ml-2 terminal-font">
            Decode The Code-ai — AI Build Process
          </span>
          <div className="ml-auto flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-xs text-green-400 terminal-font">LIVE</span>
          </div>
        </div>

        {/* Log body */}
        <div className="px-5 py-4 space-y-1.5 min-h-[200px]">
          {visibleLogs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-3 terminal-font text-sm"
            >
              <span className="text-slate-600 text-xs mt-0.5 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="shrink-0">{log.icon}</span>
              <span className={log.color}>{log.text}</span>
              {i === visibleLogs.length - 1 && (
                <span className="text-slate-400 cursor-blink ml-0.5">█</span>
              )}
            </motion.div>
          ))}

          {visibleLogs.length === 0 && (
            <div className="flex items-center gap-2 terminal-font text-sm text-slate-500">
              <span>01</span>
              <span className="text-slate-400 cursor-blink">█</span>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="px-5 pb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500 terminal-font">Build Progress</span>
            <span className="text-xs text-blue-400 terminal-font font-bold">{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingTerminal;
