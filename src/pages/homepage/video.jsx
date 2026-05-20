import React, { useState } from "react";

const VideoSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-white py-40 sm:py-40 overflow-hidden font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: High-Fidelity Video Mock Player */}
          <div className="relative w-full">
            <div 
              onClick={() => setIsModalOpen(true)}
              className="relative aspect-video w-full rounded-2xl bg-slate-200/90 shadow-md border border-slate-300 overflow-hidden flex items-center justify-center cursor-pointer group transition-all duration-300 hover:shadow-xl hover:border-slate-400"
            >
              {/* Soft decorative background SVG shape mimicking a YouTube logo watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-25 select-none pointer-events-none transition-transform duration-500 group-hover:scale-105">
                <svg className="w-36 h-36 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837z" />
                </svg>
              </div>

              {/* Central YouTube Play Button Mockup */}
              <div className="relative z-10 w-16 h-11 sm:w-20 sm:h-14 bg-[#2b2b2b] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 transform group-hover:scale-110 group-hover:bg-[#ff0000] active:scale-95">
                {/* White Play Triangle */}
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current ml-1" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>

              {/* Subtle reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Detailed Corporate Profile */}
          <div className="flex flex-col justify-center">
            {/* Small Brand Kicker Text */}
            <span className="text-brand-cyan text-xs sm:text-[13px] font-black tracking-[0.2em] uppercase block mb-3 font-sans">
              Mahadev Agro
            </span>

            {/* Main Title Heading */}
            <h2 className="text-brand-teal font-extrabold text-2xl sm:text-[32px] sm:leading-[1.25] tracking-wide mb-6 font-sans uppercase">
              We are a fast growing exporter of <span className="text-brand-cyan">Agro-Products</span> from India
            </h2>

            {/* Quote and Subtitle Section */}
            <div className="flex items-start space-x-4 mb-8 relative">
              {/* Soft Elegant Quotation Mark SVG */}
              <div className="flex-shrink-0 text-slate-200 select-none mt-1">
                <svg className="w-8 h-8 fill-current opacity-85" viewBox="0 0 24 24">
                  <path d="M9.5 5.5c-2.484 0-4.5 2.016-4.5 4.5 0 1.222.492 2.324 1.285 3.129C5.59 14.394 5 15.626 5 17c0 2.484 2.016 4.5 4.5 4.5s4.5-2.016 4.5-4.5c0-1.222-.492-2.324-1.285-3.129.693-.693 1.285-1.925 1.285-3.296 0-2.484-2.016-4.5-4.5-4.5zm10 0c-2.484 0-4.5 2.016-4.5 4.5 0 1.222.492 2.324 1.285 3.129-.693.693-1.285 1.925-1.285 3.296 0 2.484 2.016 4.5 4.5 4.5s4.5-2.016 4.5-4.5c0-1.222-.492-2.324-1.285-3.129.693-.693 1.285-1.925 1.285-3.296 0-2.484-2.016-4.5-4.5-4.5z" />
                </svg>
              </div>
              <p className="text-slate-500 font-medium text-[13.5px] sm:text-[14.5px] leading-relaxed">
                Mahadev Agro has an excellent team with profound industry experience to fulfill all the orders in high-quality and with competitive pricing.
              </p>
            </div>

            {/* White Left-Border Accent Highlight Card */}
            <div className="bg-white border-l-[4px] border-brand-cyan rounded-r-2xl shadow-md p-6 sm:p-7 transform transition-all duration-300 hover:shadow-lg hover:translate-x-1">
              <p className="text-brand-teal font-extrabold text-[14.5px] sm:text-[16px] leading-relaxed">
                Successfully exported numerous products to hundreds of buyers in various countries
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Full Screen Interactive Video Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300">
          {/* Click outside backdrop container to exit */}
          <div className="absolute inset-0 cursor-pointer" onClick={() => setIsModalOpen(false)} />
          
          {/* Video player canvas container */}
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 transform scale-100 transition-all duration-300 aspect-video z-10">
            {/* Close Button */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center cursor-pointer transition-colors border border-white/10"
              aria-label="Close video"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Embedded High Quality YouTube Agriculture Presentation Video */}
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/n4fC8127q_Y?autoplay=1" 
              title="Mahadev Agro Corporate Introduction Video" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoSection;
