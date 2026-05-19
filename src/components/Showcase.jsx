import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SHOWCASES = [
  {
    title: 'SaaS Dashboard',
    desc: 'A project management SaaS with kanban boards and AI assistant',
    tags: ['Dark Mode', 'Dashboard', 'Analytics'],
    gradient: 'from-blue-600 via-indigo-600 to-purple-600',
    accent: 'rgba(99,102,241,0.3)',
    ui: [
      { type: 'navbar', color: 'bg-slate-800/80' },
      { type: 'hero',   color: 'from-blue-500 to-purple-600' },
      { type: 'cards',  colors: ['bg-slate-700/60', 'bg-slate-700/60', 'bg-slate-700/60'] },
    ],
  },
  {
    title: 'E-Commerce Store',
    desc: 'A premium fashion marketplace with product listings and cart',
    tags: ['Shopping', 'Products', 'Cart'],
    gradient: 'from-pink-600 via-rose-500 to-orange-500',
    accent: 'rgba(244,63,94,0.3)',
    ui: [
      { type: 'navbar', color: 'bg-rose-900/60' },
      { type: 'hero',   color: 'from-pink-500 to-orange-400' },
      { type: 'cards',  colors: ['bg-rose-900/40', 'bg-rose-900/40', 'bg-rose-900/40'] },
    ],
  },
  {
    title: 'Crypto Portfolio',
    desc: 'A real-time crypto tracker with portfolio analytics and alerts',
    tags: ['Finance', 'Charts', 'DeFi'],
    gradient: 'from-emerald-600 via-teal-500 to-cyan-500',
    accent: 'rgba(16,185,129,0.3)',
    ui: [
      { type: 'navbar', color: 'bg-emerald-900/60' },
      { type: 'hero',   color: 'from-emerald-500 to-cyan-400' },
      { type: 'cards',  colors: ['bg-emerald-900/40', 'bg-emerald-900/40', 'bg-emerald-900/40'] },
    ],
  },
  {
    title: 'AI Learning Platform',
    desc: 'Coding bootcamp platform with AI-personalized learning paths',
    tags: ['EdTech', 'Courses', 'AI Tutor'],
    gradient: 'from-violet-600 via-purple-500 to-fuchsia-500',
    accent: 'rgba(139,92,246,0.3)',
    ui: [
      { type: 'navbar', color: 'bg-violet-900/60' },
      { type: 'hero',   color: 'from-violet-500 to-fuchsia-400' },
      { type: 'cards',  colors: ['bg-violet-900/40', 'bg-violet-900/40', 'bg-violet-900/40'] },
    ],
  },
];

const MockUI = ({ ui, gradient }) => (
  <div className="w-full h-full bg-slate-950 rounded-xl overflow-hidden flex flex-col gap-1.5 p-2">
    {/* Simulated Navbar */}
    <div className={`${ui[0].color} backdrop-blur-sm rounded-lg px-3 py-2 flex items-center justify-between`}>
      <div className="flex items-center gap-1.5">
        <div className={`w-5 h-5 rounded-md bg-gradient-to-br ${gradient} opacity-90`} />
        <div className="w-16 h-2 bg-white/20 rounded-full" />
      </div>
      <div className="hidden sm:flex gap-2">
        {[1,2,3].map(i => (
          <div key={i} className="w-8 h-1.5 bg-white/15 rounded-full" />
        ))}
      </div>
      <div className={`w-12 h-5 rounded-md bg-gradient-to-r ${gradient} opacity-80`} />
    </div>

    {/* Simulated Hero */}
    <div className={`relative rounded-xl bg-gradient-to-br ${ui[1].color} opacity-90 p-4 flex flex-col gap-2 flex-1`}>
      <div className="w-24 h-1.5 bg-white/30 rounded-full" />
      <div className="w-40 h-3 bg-white/50 rounded-full" />
      <div className="w-32 h-2 bg-white/30 rounded-full" />
      <div className="w-20 h-1.5 bg-white/20 rounded-full" />
      <div className="mt-1 flex gap-2">
        <div className="w-16 h-5 rounded-lg bg-white/25 backdrop-blur-sm" />
        <div className="w-12 h-5 rounded-lg border border-white/20" />
      </div>
    </div>

    {/* Simulated Cards row */}
    <div className="grid grid-cols-3 gap-1.5" >
      {ui[2].colors.map((c, i) => (
        <div key={i} className={`${c} rounded-lg p-2 flex flex-col gap-1`}>
          <div className="w-5 h-5 rounded-md bg-white/10" />
          <div className="w-full h-1.5 bg-white/15 rounded-full" />
          <div className="w-3/4 h-1.5 bg-white/10 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

const Showcase = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="showcase" ref={ref} className="relative pt-16 md:pt-24 pb-24 md:pb-40 overflow-hidden border-t border-white/5 mt-0 md:mt-0" style={{margin:"30px 20px",paddingTop:"50px"}}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob-2 absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-purple-900 to-indigo-900 opacity-20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4 sm:mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            What Gets Generated
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 sm:mb-6" style={{marginBottom:"30px"}}>
            Real Websites,{' '}
            <span className="gradient-text">Instantly Built</span>
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {SHOWCASES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: 'easeOut' }}
              className="group relative"
              
            >
              {/* Hover glow */}
              <div
                className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-md"
                style={{ background: s.accent }}
              />

              <div className="relative glass-card rounded-2xl overflow-hidden border border-white/8 group-hover:border-white/15 transition-all duration-300" style={{padding:"50px"}}>
                {/* Preview Window */}
                <div className="relative h-48 p-3 bg-slate-950">
                  {/* Window chrome */}
                  <div className="absolute top-3 left-3 right-3 flex items-center gap-1.5 z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                    <div className="ml-3 flex-1 h-4 rounded-md bg-white/5 border border-white/5 flex items-center px-2">
                      <span className="text-[8px] text-slate-600 font-mono">localhost:5173</span>
                    </div>
                  </div>

                  <div className="mt-6 h-full">
                    <MockUI ui={s.ui} gradient={s.gradient} />
                  </div>

                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-xl pointer-events-none`} />
                </div>

                {/* Info */}
                <div className="px-6 pt-5 pb-6">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${s.gradient}`} />
                    <h3 className="font-bold text-white text-sm">{s.title}</h3>
                  </div>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">{s.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] px-2.5 py-0.5 rounded-full border border-white/8 text-slate-300 bg-white/3"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How it works strip */}
        <motion.div
          id="how-it-works"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-36 sm:mt-48"
          style={{margin:"30px"}}
        >
          <div className="text-center mb-16" style={{marginBottom:"30px"}}>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-slate-400">Three steps from idea to download</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
            {/* Connector line (desktop) */}
            <div className="absolute top-8 left-1/4 right-1/4 h-px hidden sm:block"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)' }} />

            {[
              {
                step: '01',
                icon: '✍️',
                title: 'Describe Your Idea',
                desc: 'Type your startup, app, or business concept into the prompt box.',
                color: 'from-blue-500 to-indigo-600',
              },
              {
                step: '02',
                icon: '🤖',
                title: 'AI Builds It',
                desc: 'Groq AI generates all React components, styles, and configs.',
                color: 'from-purple-500 to-fuchsia-600',
              },
              {
                step: '03',
                icon: '📦',
                title: 'Download & Launch',
                desc: 'Get a ZIP file with your complete project. Run npm install && npm run dev.',
                color: 'from-emerald-500 to-teal-600',
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + i * 0.15, duration: 0.6 }}
                className="glass-card rounded-2xl p-7 text-center relative"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl mx-auto mb-5`}>
                  {item.icon}
                </div>
                <div className={`text-xs font-black mb-2 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                  STEP {item.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Showcase;
