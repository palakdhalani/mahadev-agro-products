import React, { useState, useEffect, useRef } from "react";

const Testimonials = () => {
  const [activeSlide, setActiveSlide] = useState(4); // Default to active 5th dash to match screenshot index
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: "Mostafa Hassan",
      location: "Cairo, Egypt",
      quote:
        "Great service and a very good team - offering not only good products and rates but also support, suggestions and advice when needed. Always ready to give us a quick response, which is very important for us. Keep it up!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      id: 2,
      name: "Firas Rashid",
      location: "Muscat, Oman",
      quote:
        "I buy blind because I know you take care of me and whatever you describe to me is accurate. Thanks for this business and I hope we will have more. Our system and the trust we have between one another is a good thing that enabled us to do the business. Shukran Lakum",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      id: 3,
      name: "Hamad Ali",
      location: "Doha, Qatar",
      quote:
        "Absolutely amazing service and products. Their deep knowledge of agricultural exports and trade policies made our shipping process smooth and timely. They kept us updated at every single stage of transit!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      id: 4,
      name: "Zayd Mansoor",
      location: "Dubai, UAE",
      quote:
        "We have worked with them for three years importing premium Basmati rice and pulses. The cargo packaging is immaculate, and the delivery schedules are always respected. Highly recommended and reliable partner.",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      id: 5,
      name: "Antoine Dubois",
      location: "Marseille, France",
      quote:
        "Extremely professional team, excellent products and highly competitive rates. Their suggestions and market advice helped us make the right import choices. A reliable and highly efficient partner for agro commodities!",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
    },
  ];

  // Autoplay functionality
  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % testimonials.length);
      }, 5500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, testimonials.length]);

  const handleDashClick = (index) => {
    setActiveSlide(index);
  };

  // Determine which two reviews are active on desktop
  const firstCardIndex = activeSlide;
  const secondCardIndex = (activeSlide + 1) % testimonials.length;

  const firstReview = testimonials[firstCardIndex];
  const secondReview = testimonials[secondCardIndex];

  return (
    <section
      className="py-24 sm:py-28 relative overflow-hidden bg-white border-t border-slate-100/50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* High-Rise Corporate Skyline Background Image (Washed-out Grayscale) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
          alt="Corporate high-rise skyscrapers skyline backdrop"
          className="w-full h-full object-cover grayscale opacity-[0.04] sm:opacity-[0.06] select-none pointer-events-none"
        />
        {/* Soft gradient wash overlay to match clean aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/95 pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Two-Column Testimonial Layout Grid */}
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1 */}
          <div className="bg-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] border border-slate-100/40 rounded-xl p-8 sm:p-12 flex flex-col justify-between min-h-[300px] sm:min-h-[340px] transform transition-all duration-[800ms] hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] cursor-pointer">
            {/* Quote Text */}
            <p className="text-slate-600 text-sm sm:text-[15.5px] leading-relaxed mb-8 font-sans font-medium">
              "{firstReview.quote}"
            </p>

            {/* User Info Block */}
            <div className="flex items-center gap-4 sm:gap-5 select-none">
              {/* Circular Avatar with 3px Cyan Border */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-[3px] border-[#00AEEF] bg-slate-100 flex-shrink-0 shadow-sm transition-transform duration-500 hover:scale-105">
                <img
                  src={firstReview.avatar}
                  alt={firstReview.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              
              <div>
                <h4 className="text-[#0E4F73] font-sans font-extrabold text-base sm:text-[18px] mb-0.5 leading-none">
                  {firstReview.name}
                </h4>
                <span className="text-[#00AEEF] font-sans font-black text-xs tracking-wider uppercase">
                  {firstReview.location}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 (Desktop only, hidden on small screens) */}
          <div className="hidden md:flex bg-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] border border-slate-100/40 rounded-xl p-8 sm:p-12 flex-col justify-between min-h-[300px] sm:min-h-[340px] transform transition-all duration-[800ms] hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] cursor-pointer">
            {/* Quote Text */}
            <p className="text-slate-600 text-sm sm:text-[15.5px] leading-relaxed mb-8 font-sans font-medium">
              "{secondReview.quote}"
            </p>

            {/* User Info Block */}
            <div className="flex items-center gap-4 sm:gap-5 select-none">
              {/* Circular Avatar with 3px Cyan Border */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-[3px] border-[#00AEEF] bg-slate-100 flex-shrink-0 shadow-sm transition-transform duration-500 hover:scale-105">
                <img
                  src={secondReview.avatar}
                  alt={secondReview.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              
              <div>
                <h4 className="text-[#0E4F73] font-sans font-extrabold text-base sm:text-[18px] mb-0.5 leading-none">
                  {secondReview.name}
                </h4>
                <span className="text-[#00AEEF] font-sans font-black text-xs tracking-wider uppercase">
                  {secondReview.location}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* 5-Dash Pagination Indicators Centered under Cards */}
        <div className="flex justify-center items-center gap-2.5 mt-12 sm:mt-16 relative z-10 select-none">
          {testimonials.map((_, index) => {
            const isActive = activeSlide === index;
            return (
              <button
                key={index}
                onClick={() => handleDashClick(index)}
                className={`h-1.5 rounded-full transition-all duration-700 focus:outline-none cursor-pointer ${
                  isActive
                    ? "w-8 bg-[#0E4F73] shadow-sm" // Active dash is navy (matching screenshot 5th dot index style)
                    : "w-8 bg-[#00AEEF] hover:bg-[#00AEEF]/80" // Inactive dashes are cyan
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
