import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const FEATURES = [
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
    title: "AI-Powered Generation",
    desc: "Leverages Groq's lightning-fast llama-3.3-70b model to understand your idea and architect a complete website structure in seconds.",
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(59,130,246,0.25)",
    badge: "Core",
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
    title: "React + Tailwind Output",
    desc: "Every generated project is a fully functional React + Vite + Tailwind CSS application with modern components, ready for production.",
    gradient: "from-cyan-500 to-blue-600",
    glow: "rgba(6,182,212,0.25)",
    badge: "Stack",
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
    ),
    title: "Instant ZIP Download",
    desc: "Your generated project is automatically packaged into a downloadable ZIP — complete folder structure, config files, and all components included.",
    gradient: "from-purple-500 to-fuchsia-600",
    glow: "rgba(139,92,246,0.25)",
    badge: "Download",
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Lightning Fast",
    desc: "Groq's purpose-built LPU hardware delivers inference at thousands of tokens/second — your website is ready in under 30 seconds.",
    gradient: "from-yellow-400 to-orange-500",
    glow: "rgba(245,158,11,0.25)",
    badge: "Speed",
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Fully Responsive",
    desc: "Every generated website is mobile-first and responsive by design, with Tailwind breakpoints that work flawlessly on all screen sizes.",
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.25)",
    badge: "Mobile",
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      </svg>
    ),
    title: "Component Architecture",
    desc: "Navbar, Hero, Features, and Footer as separate, clean components — easy to customize, extend, and plug into any existing project.",
    gradient: "from-pink-500 to-rose-600",
    glow: "rgba(236,72,153,0.25)",
    badge: "Clean Code",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const Features = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="features"
      ref={ref}
      className="relative pt-16 md:pt-24 pb-24 md:pb-40 overflow-hidden border-t border-white/5 mt-0 md:mt-0"
    style={{margin:"50px 30px"}}>
      {/* Section bg glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px neon-line opacity-40" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-px neon-line opacity-40" />
        <div className="blob absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-blue-900 to-indigo-900 opacity-20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6 backdrop-blur-sm">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
            Everything You Need
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 sm:mb-6" style={{marginBottom:"20px"}}>
            Supercharged <span className="gradient-text">AI Features</span>
          </h2>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8" >
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={cardVariants}
              className="relative group"
            >
              {/* Glow on hover */}
              <div
                className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                style={{
                  background: `linear-gradient(135deg, ${f.glow}, transparent)`,
                }}
              />

              <div className="relative glass-card rounded-2xl p-6 sm:p-7 lg:p-8 h-full flex flex-col gap-5">
                {/* Icon */}
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white shrink-0`}
                    style={{ boxShadow: `0 8px 24px ${f.glow}` }}
                  >
                    {f.icon}
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full border border-white/10 bg-slate-950/60 text-slate-300 backdrop-blur-md">
                    {f.badge}
                  </span>
                </div>

                {/* Content */}
                <div style={{padding:"50px"}}>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {f.desc}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  className={`mt-auto h-px bg-gradient-to-r ${f.gradient} opacity-20 group-hover:opacity-60 transition-opacity duration-300`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-16 sm:mt-20 lg:mt-28 mb-8 sm:mb-12 lg:mb-16 relative overflow-hidden rounded-3xl glass-card border border-white/8 p-6 sm:p-8 lg:p-10 text-center"
        ></motion.div>
      </div>
    </section>
  );
};

export default Features;
