import React from "react";

// Subtle global Trade World Map Pattern in the background
const WorldMapSVG = () => (
  <svg
    viewBox="0 0 1000 420"
    className="absolute inset-0 w-full h-full object-cover opacity-[0.05] sm:opacity-[0.06] select-none pointer-events-none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      {/* Pattern that generates high-density grid dots for continent shapes */}
      <pattern id="dotPattern" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#0E4F73" />
      </pattern>
    </defs>
    
    {/* Stylized Continents filled with high-fidelity dotPattern */}
    {/* North America */}
    <path
      d="M80 80h80l40 20h40l30-20h60l10 30-20 40-10 10-10 30-30 20-20 30h-40l-20-40-10-10-40-10-20-40v-30l20-10z"
      fill="url(#dotPattern)"
    />
    {/* South America */}
    <path
      d="M240 220l30 20h30l20 20-15 30-25 50-20 40-10 20h-20l-10-20-10-50 10-40 20-50z"
      fill="url(#dotPattern)"
    />
    {/* Greenland */}
    <path
      d="M250 30l30 10 20 30-10 30-45-10-15-30 20-30z"
      fill="url(#dotPattern)"
    />
    {/* Eurasia / Europe & Asia */}
    <path
      d="M400 60h260l80 20 40 40 40 10-10 30-30 10-20 30-40 10-30 30-50-10-40 30h-40l-30-20-35-10-15 20-30 10-45-20-15-40 20-40-10-30 15-20 25-10z"
      fill="url(#dotPattern)"
    />
    {/* Africa */}
    <path
      d="M430 180l40-10h60l40 30 20 30-10 40-30 50-20 30-20-10v-30l-20-30-30-30-30-30z"
      fill="url(#dotPattern)"
    />
    {/* Australia */}
    <path
      d="M750 280l30 10 30-10 20 20-15 30-35 20-40-10-20-30 30-30z"
      fill="url(#dotPattern)"
    />
  </svg>
);

const IconSection = () => {
  const stats = [
    {
      id: "products",
      number: "128 +",
      label: "Products",
      // Wheat / Stalk of Grain Outline Icon
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="#00AEEF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-14 h-14 transition-transform duration-500 group-hover:scale-110"
        >
          {/* Main vertical stem */}
          <path d="M32 56V16" />
          
          {/* Top terminal grain kernel */}
          <path d="M32 16 C32 11, 30 7, 32 3 C34 7, 32 11, 32 16 Z" />
          <path d="M32 8 L32 2" strokeWidth="1.5" /> {/* Top bristle */}

          {/* Left grain kernels and branching bristles */}
          <g>
            <path d="M32 22 C24 18, 18 26, 22 30 C26 30, 30 26, 32 22 Z" />
            <path d="M22 30 L13 21" strokeWidth="1.5" />
            
            <path d="M32 32 C24 28, 18 36, 22 40 C26 40, 30 36, 32 32 Z" />
            <path d="M22 40 L13 31" strokeWidth="1.5" />
            
            <path d="M32 42 C24 38, 18 46, 22 50 C26 50, 30 46, 32 42 Z" />
            <path d="M22 50 L13 41" strokeWidth="1.5" />
          </g>

          {/* Right grain kernels and branching bristles */}
          <g>
            <path d="M32 22 C40 18, 46 26, 42 30 C38 30, 34 26, 32 22 Z" />
            <path d="M42 30 L51 21" strokeWidth="1.5" />
            
            <path d="M32 32 C40 28, 46 36, 42 40 C38 40, 34 36, 32 32 Z" />
            <path d="M42 40 L51 31" strokeWidth="1.5" />
            
            <path d="M32 42 C40 38, 46 46, 42 50 C38 50, 34 46, 32 42 Z" />
            <path d="M42 50 L51 41" strokeWidth="1.5" />
          </g>
        </svg>
      ),
    },
    {
      id: "clients",
      number: "215 +",
      label: "Clients",
      // Clients Group Outline Icon (3 Symmetrical People)
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="#00AEEF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-14 h-14 transition-transform duration-500 group-hover:scale-110"
        >
          {/* Left Person (Behind) */}
          <circle cx="20" cy="27" r="6" />
          <path d="M8 47c0-5 5-8 12-8c2.5 0 4.8.5 6.5 1.5" />
          
          {/* Right Person (Behind) */}
          <circle cx="44" cy="27" r="6" />
          <path d="M37.5 40.5c1.7-1 4-1.5 6.5-1.5c7 0 12 3 12 8" />
          
          {/* Center Person (Front) */}
          <circle cx="32" cy="23" r="8" />
          <path d="M16 49c0-6 7-10 16-10s16 4 16 10" />
        </svg>
      ),
    },
    {
      id: "execution",
      number: "100 %",
      label: "Execution",
      // Target/Bullseye Outline Icon with striking arrow
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="#00AEEF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-14 h-14 transition-transform duration-500 group-hover:scale-110"
        >
          <circle cx="32" cy="32" r="22" />
          <circle cx="32" cy="32" r="14" />
          <circle cx="32" cy="32" r="6" />
          
          {/* Arrow pointing down-left striking center */}
          <path d="M48 16 L34 30" />
          <path d="M33 24 L34 30 L40 31" />
          {/* Fletching details at arrow tail */}
          <path d="M44 12 L49 17" />
          <path d="M47 9 L52 14" />
        </svg>
      ),
    },
    {
      id: "satisfaction",
      number: "100 %",
      label: "Satisfaction",
      // Thumbs Up Outline Icon
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00AEEF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-14 h-14 transition-transform duration-500 group-hover:scale-110"
        >
          <path d="M7 10v12" />
          <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#F2F5F8] to-[#ECF0F4] py-20 relative overflow-hidden border-t border-b border-slate-100/50">
      {/* Dynamic Dotted World Map Graphic */}
      <WorldMapSVG />

      {/* Grid container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 md:gap-x-12 lg:gap-x-16 justify-items-center items-start  mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center group "
            >
              {/* White Floating Circular Card */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-[0_12px_36px_rgba(0,0,0,0.04)] border border-slate-100/70 flex items-center justify-center transition-all duration-500 transform hover:-translate-y-2 hover:shadow-[0_20px_48px_rgba(0,0,0,0.08)] cursor-pointer">
                {/* Micro-interactive soft glowing ring on hover */}
                <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-[#00AEEF]/20 group-hover:scale-105 transition-all duration-500" />
                {stat.icon}
              </div>

              {/* Stat Number */}
              <h3 className="text-[#0E4F73] font-sans font-black text-2xl sm:text-[32px] tracking-tight leading-none mt-7 mb-1.5 transition-colors duration-300 text-center select-none">
                {stat.number}
              </h3>

              {/* Sublabel Text */}
              <span className="text-[#00AEEF] font-sans font-extrabold text-xs sm:text-[13px] tracking-[0.15em] uppercase text-center block select-none">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IconSection;
