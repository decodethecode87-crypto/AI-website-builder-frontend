import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LoadingTerminal from './LoadingTerminal';
import toast from 'react-hot-toast';

const EXAMPLE_PROMPTS = [
  'A SaaS task management app with AI-powered prioritization',
  'A crypto portfolio tracker with real-time price alerts',
  'A marketplace for freelance designers and clients',
  'A fitness app with workout plans and progress tracking',
  'An e-learning platform for coding bootcamp students',
];

const Hero = () => {
  const [prompt, setPrompt] = useState('');
  const [projectType, setProjectType] = useState('frontend');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [charCount, setCharCount] = useState(0);
  const textareaRef = useRef(null);

  const handlePromptChange = (e) => {
    setPrompt(e.target.value);
    setCharCount(e.target.value.length);
    setError('');
  };

  const handleExampleClick = (example) => {
    setPrompt(example);
    setCharCount(example.length);
    setError('');
    textareaRef.current?.focus();
  };

  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!prompt.trim() || prompt.trim().length < 5) {
      setError('Please describe your idea (at least 5 characters).');
      toast.error('Please enter a descriptive prompt (at least 5 characters).');
      return;
    }
    setIsLoading(true);
    setError('');
    setIsSuccess(false);

    const loadingMessage = 'Generating and packaging your codebase...';
    
    toast.loading(loadingMessage, { id: 'build' });

    try {
        // Download mode - get ZIP file
        const response = await axios.post(
          '/api/generate-download',
          { prompt: prompt.trim(), projectType },
          { 
            timeout: 180000,
            responseType: 'blob'
          }
        );

        // Create download link and trigger download
        const url = window.URL.createObjectURL(response.data);
        const link = document.createElement('a');
        link.href = url;
        link.download = `website-${Date.now()}.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        setIsSuccess(true);
        toast.success('Codebase ZIP downloaded! Extract and check the README', { id: 'build', duration: 4000 });
        
        // Reset form after success
        setTimeout(() => {
          setPrompt('');
          setCharCount(0);
          setIsSuccess(false);
        }, 2000);

    } catch (err) {
      let msg = 'Generation failed. Please try again.';
      if (err.response?.data?.error) {
        msg = err.response.data.error;
      } else if (err.message) {
        msg = err.message;
      }
      setError(msg);
      toast.error(`Error: ${msg}`, { id: 'build', duration: 5000 });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleGenerate();
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-pattern pt-28 md:pt-20 pb-16 md:pb-24" style={{paddingTop:"100px"}}>

      {/* Animated Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-600 to-indigo-800" />
        <div className="blob-2 absolute bottom-[-5%] right-[-5%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-purple-700 to-fuchsia-800" />
        <div className="blob-3 absolute top-[40%] left-[55%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-cyan-600 to-blue-700" />
      </div>

      {/* Radial glow center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 text-center flex flex-col items-center w-full">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-10 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
          </span>
          Powered by Groq · llama-3.3-70b-versatile
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-4 sm:mb-6 lg:mb-8"
        >
          <span className="text-white block">Build Any Website</span>
          <span className="gradient-text text-glow block">With One Prompt</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto mb-2 sm:mb-3 leading-relaxed"
        style={{marginTop:"10px"}}>
          Describe your startup, app, or business idea — and our AI instantly generates
          a production-ready <span className="text-blue-400 font-semibold">React + Tailwind</span> codebase,
          ready to download and deploy.
        </motion.p>

     

        {/* Prompt Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="relative max-w-3xl mx-auto w-full px-4 sm:px-0"
        >
          {/* Project Type Segment Control */}
          <div className="flex justify-center items-center p-1.5 bg-slate-950/90 border border-white/10 rounded-xl mb-8 max-w-xs sm:max-w-sm mx-auto backdrop-blur-md shadow-2xl" style={{marginTop:"20px"}}>
            <button
              type="button"
              onClick={() => setProjectType('frontend')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 sm:px-4 text-xs font-bold rounded-2xl transition-all duration-300 cursor-pointer ${
                projectType === 'frontend'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Frontend Only
            </button>
            <button
              type="button"
              onClick={() => setProjectType('fullstack')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 sm:px-4 text-xs font-bold rounded-lg transition-all duration-300 cursor-pointer ${
                projectType === 'fullstack'
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Full Stack App
            </button>
          </div>

          <div className={`relative rounded-2xl transition-all duration-300 ${
            error ? 'gradient-border-error' : 'gradient-border'
          }`}>
            <div className="gradient-border-inner rounded-[11px] overflow-hidden">
              <div className="glass-card rounded-[11px] p-1.5">
                {/* Textarea */}
                <textarea
                style={{padding:"20px"}}
                  ref={textareaRef}
                  value={prompt}
                  onChange={handlePromptChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe your website idea... e.g. 'A SaaS project management tool with kanban boards and team collaboration'"
                  rows={4}
                  maxLength={500}
                  className="w-full bg-transparent text-white placeholder-slate-500 text-base px-5 pt-5 pb-3 resize-none outline-none leading-relaxed"
                />

                {/* Bottom bar */}
                <div className="flex items-center justify-between px-5 pb-4 pt-1">
                  <span className={`text-xs ${charCount > 450 ? 'text-amber-400' : 'text-slate-600'}`}>
                    {charCount}/500
                  </span>
                  <span className="text-xs text-slate-600 hidden sm:block">
                    ⌘ + Enter to generate
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-red-400 text-sm mt-2 text-left pl-1"
              >
                ⚠ {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Generate Button */}
          <motion.button
            onClick={handleGenerate}
            disabled={isLoading}
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
            className={`mt-4 w-full py-4 px-8 rounded-xl text-base font-bold text-white relative overflow-hidden transition-all duration-300 ${
              isLoading
                ? 'opacity-75 cursor-not-allowed bg-gradient-to-r from-blue-700 to-purple-700'
                : isSuccess
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                : 'btn-primary'
            }`}
            style={{ boxShadow: isLoading ? 'none' : '0 8px 40px rgba(99,102,241,0.35)' , marginTop:"10px",padding:"10px 0"}}
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  AI is building your website...
                </>
              ) : isSuccess ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Download Started!
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Website — Free
                </>
              )}
            </span>
          </motion.button>
        </motion.div>

        {/* Loading Terminal */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <LoadingTerminal />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Example Prompts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-14 mb-4"
          style={{marginTop:"10px"}}
        >
          <p className="text-xs text-slate-600 uppercase tracking-widest mb-5 font-semibold">
            Try an example
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 px-4">
            {EXAMPLE_PROMPTS.map((ex, i) => (
              <motion.button
                key={i}
                onClick={() => handleExampleClick(ex)}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="px-4.5 py-2.5 text-xs text-slate-300 hover:text-white rounded-full btn-secondary transition-all duration-200 cursor-pointer shadow-md"
              >
                {ex}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-24 sm:mt-28 flex items-center justify-center gap-8 sm:gap-16 w-full"
          style={{marginTop:"20px"}}
        >
          {[
            { label: 'Websites Generated', value: '10,000+' },
            { label: 'AI Model', value: 'Llama 3.3' },
            { label: 'Avg. Build Time', value: '< 30s' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black gradient-text">{value}</div>
              <div className="text-xs text-slate-500 mt-1.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
