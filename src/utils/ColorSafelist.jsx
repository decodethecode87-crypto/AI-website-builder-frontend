import React from 'react';

// This file exists solely to ensure Tailwind CSS compiler 
// generates the necessary classes for our dynamic themes.
const ColorSafelist = () => {
  return (
    <div className="hidden">
      {/* Backgrounds */}
      <div className="bg-blue-500 bg-blue-600 bg-blue-700 bg-indigo-500 bg-indigo-600 bg-indigo-700 bg-rose-500 bg-rose-600 bg-rose-700 bg-emerald-500 bg-emerald-600 bg-emerald-700 bg-violet-500 bg-violet-600 bg-violet-700 bg-cyan-500 bg-cyan-600 bg-cyan-700 bg-fuchsia-500 bg-fuchsia-600 bg-fuchsia-700 bg-purple-500 bg-purple-600 bg-purple-700" />
      {/* Text */}
      <div className="text-blue-400 text-blue-500 text-indigo-400 text-indigo-500 text-rose-400 text-rose-500 text-emerald-400 text-emerald-500 text-violet-400 text-violet-500 text-cyan-400 text-cyan-500 text-fuchsia-400 text-fuchsia-500 text-purple-400 text-purple-500" />
      {/* Gradients */}
      <div className="from-blue-400 from-blue-500 from-blue-600 to-blue-400 to-blue-500 to-blue-600 to-blue-700 to-blue-800" />
      <div className="from-indigo-400 from-indigo-500 from-indigo-600 to-indigo-400 to-indigo-500 to-indigo-600 to-indigo-700 to-indigo-800" />
      <div className="from-rose-400 from-rose-500 from-rose-600 to-rose-400 to-rose-500 to-rose-600 to-rose-700 to-rose-800" />
      <div className="from-emerald-400 from-emerald-500 from-emerald-600 to-emerald-400 to-emerald-500 to-emerald-600 to-emerald-700 to-emerald-800" />
      <div className="from-violet-400 from-violet-500 from-violet-600 to-violet-400 to-violet-500 to-violet-600 to-violet-700 to-violet-800" />
      <div className="from-cyan-400 from-cyan-500 from-cyan-600 to-cyan-400 to-cyan-500 to-cyan-600 to-cyan-700 to-cyan-800" />
      <div className="from-fuchsia-400 from-fuchsia-500 from-fuchsia-600 to-fuchsia-400 to-fuchsia-500 to-fuchsia-600 to-fuchsia-700 to-fuchsia-800" />
      <div className="from-purple-400 from-purple-500 from-purple-600 to-purple-400 to-purple-500 to-purple-600 to-purple-700 to-purple-800" />
      {/* Borders */}
      <div className="border-blue-500 border-indigo-500 border-rose-500 border-emerald-500 border-violet-500 border-cyan-500 border-fuchsia-500 border-purple-500" />
      {/* Shadows */}
      <div className="shadow-blue-500/20 shadow-blue-500/25 shadow-blue-500/30" />
      <div className="shadow-indigo-500/20 shadow-indigo-500/25 shadow-indigo-500/30" />
      <div className="shadow-rose-500/20 shadow-rose-500/25 shadow-rose-500/30" />
      <div className="shadow-emerald-500/20 shadow-emerald-500/25 shadow-emerald-500/30" />
      <div className="shadow-violet-500/20 shadow-violet-500/25 shadow-violet-500/30" />
      <div className="shadow-cyan-500/20 shadow-cyan-500/25 shadow-cyan-500/30" />
      <div className="shadow-fuchsia-500/20 shadow-fuchsia-500/25 shadow-fuchsia-500/30" />
      <div className="shadow-purple-500/20 shadow-purple-500/25 shadow-purple-500/30" />
    </div>
  );
};

export default ColorSafelist;
