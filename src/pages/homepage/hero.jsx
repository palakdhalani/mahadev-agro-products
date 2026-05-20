import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2022/05/slider-new-rice.jpg",
      label: "Indian Grains",
      desc: "Nurtured by nature, harvested with care."
    },
    {
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/10/wings-impex-pulses-and-lentils-slider.jpg",
      label: "Premium Pulses",
      desc: "Rich nutritional value, pristine purity grains."
    },
    {
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/10/wings-impex-oil-seeds-slider.jpg",
      label: "Organic Crops",
      desc: "Sustainable agriculture direct from farms."
    }
  ];

  // Auto-play slider every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const infoCards = [
    {
      title: "Reliable Source For Agro-Products",
      desc: "Your one stop destination for all your Agro-Product requirements from India.Your one stop destination for all your Agro-Product requirements from India"
    },
    {
      title: "Established Trust & Relationship",
      desc: "An undeniable reputation of supplying quality products to hundreds of buyers.An undeniable reputation of supplying quality products to hundreds of buyers"
    },
    {
      title: "Vast Experience & Expertise",
      desc: "In business from many years, have won hearts and satisfaction of clients.In business from many years, have won hearts and satisfaction of clients"
    },
    {
      title: "Member Of Known Institutions",
      desc: "Always ahead & updated on industry standards with active participation.Always ahead & updated on industry standards with active participation"
    }
  ];

  return (
    <section className="relative w-full overflow-visible  bg-white font-sans">
      {/* Slider Banner Section */}
      <div className="relative h-[55vh] sm:h-[65vh] w-full overflow-hidden ">
        
        {/* Slides rendering with vertical transition: images slide from top to bottom */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-transform duration-[1200ms] ease-in-out ${
              index === activeSlide ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{ transform: `translateY(${(activeSlide - index) * 100}%)` }}
          >
            {/* Background image with subtle monochrome grayscale filter to blend with B&W theme */}
            <img
              src={slide.image}
              alt={slide.label}
              className="w-full h-full object-cover filter "
            />
            {/* Subtle bottom shadow vignette for contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black " />
          </div>
        ))}

        {/* Central Indian Grains Action Badge with fadeInUp entry animation on slide change */}
        <div key={activeSlide} className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4 select-none pointer-events-none">
          <style>{`
            @keyframes slideTextUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .animate-slide-text {
              animation: slideTextUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
          `}</style>
          <div className="bg-white border-2 border-brand-cyan px-6 py-2.5 sm:px-10 sm:py-3.5 rounded-full shadow-2xl transform hover:scale-105 hover:border-brand-teal transition-all duration-300 pointer-events-auto animate-slide-text">
            <span className="text-brand-teal text-[12px] sm:text-[15px] font-black tracking-[0.2em] uppercase">
              {slides[activeSlide].label}
            </span>
          </div>
          <p className="text-white/85 text-xs sm:text-sm tracking-wide mt-3.5 font-medium text-center max-w-md drop-shadow-md animate-slide-text [animation-delay:0.1s]">
            {slides[activeSlide].desc}
          </p>
        </div>

        {/* Symmetrical Left Navigator Arrow */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-white hover:bg-brand-cyan hover:text-white border border-slate-200 hover:border-brand-cyan shadow-lg rounded-full flex items-center justify-center text-brand-teal active:scale-90 transition-all duration-200 cursor-pointer select-none"
          aria-label="Previous slide"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Symmetrical Right Navigator Arrow */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-white hover:bg-brand-cyan hover:text-white border border-slate-200 hover:border-brand-cyan shadow-lg rounded-full flex items-center justify-center text-brand-teal active:scale-90 transition-all duration-200 cursor-pointer select-none"
          aria-label="Next slide"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Indicators */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex space-x-2.5 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeSlide ? "bg-brand-cyan w-6" : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>

      {/* 4 Overlapping Info Cards Section */}
      <div className="relative container mx-auto px-4 sm:px-6  z-30 -mt-16 sm:-mt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 h-auto md:h-[320px] bg-white border border-slate-200 rounded-2xl shadow-xl divide-y md:divide-y-0 md:divide-x divide-slate-100 overflow-hidden">
          {infoCards.map((card, index) => (
            <div
              key={index}
              className="group relative p-6 sm:p-8 flex flex-col justify-center hover:bg-slate-50/70 transition-all duration-250 cursor-default"
            >
              {/* Sleek premium animated top/left brand accent bar */}
              <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-brand-cyan scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top hidden md:block"></span>
              <span className="absolute left-0 right-0 top-0 h-[4px] bg-brand-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left block md:hidden"></span>

              <h3 className="text-slate-900 font-extrabold text-[15px] sm:text-[16px] tracking-wide mb-3 leading-snug uppercase group-hover:translate-x-1 group-hover:text-brand-teal transition-all duration-300">
                {card.title}
              </h3>
              <p className="text-slate-500 font-light text-[12.5px] sm:text-[13px] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;