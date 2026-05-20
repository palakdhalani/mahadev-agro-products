import React, { useState, useEffect, useRef } from "react";

const DealsSection = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const timerRef = useRef(null);

    const slides = [
        {
            id: "03",
            title: "Exported High Quality 1121 Basmati Rice to a buyer in Paris, France",
            description: "Mahadev Agro successfully exported high quality 1121 basmati rice to a buyer in Paris, France",
            image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/07/wings-impex-deal-02.jpg"
        },
        {
            id: "04",
            title: "Supplied Premium Bold Groundnuts to wholesale importer in Rotterdam",
            description: "Mahadev Agro successfully shipped 50 Metric Tons of premium oil-rich bold groundnuts from Mumbai Port to Rotterdam",
            image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/07/wings-impex-deal-03.jpg"
        },
        {
            id: "05",
            title: "Dispatched High Grade Organic Turmeric Fingers to Hamburg, Germany",
            description: "Successfully processed, packed, and exported clean polished high-curcumin turmeric fingers for spice distributors in Europe",
            image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/07/wings-impex-deal-01.jpg"
        }
    ];

    useEffect(() => {
        if (!isHovered) {
            timerRef.current = setInterval(() => {
                setActiveSlide((prev) => (prev + 1) % slides.length);
            }, 5000);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isHovered, slides.length]);

    const handleDotClick = (index) => {
        setActiveSlide(index);
    };

    const current = slides[activeSlide];

    return (
        <section
            className="bg-slate-50 py-24 sm:py-32 relative overflow-hidden border-t border-slate-100  bg-white [background-size:20px_20px]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Dynamic CSS animations injected for fluid slider transitions */}
            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(16px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.96);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .animate-scale-in {
                    animation: scaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>

            {/* Decorative Blur Spheres */}
            <div className="absolute top-1/3 right-0 w-80 h-80 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16 sm:mb-20">
                    <span className="text-brand-cyan text-xs sm:text-[13px] font-black tracking-[0.2em] uppercase block mb-3 font-sans">
                        Featured Trades
                    </span>
                    <h2 className="text-brand-teal font-extrabold text-3xl sm:text-[40px] sm:leading-tight tracking-wide font-sans uppercase">
                        Recent Deals
                    </h2>
                </div>

                {/* Dynamic Interactive Card Slider Section */}
                <div className="mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">

                    {/* Left Card: Brand-Cyan Details Card (Now larger: lg:col-span-7) */}
                    <div className="lg:col-span-7 bg-brand-cyan text-white p-8 sm:p-12 lg:p-16 rounded-2xl shadow-xl z-20 lg:translate-x-8 relative flex flex-col justify-between min-h-[420px] lg:min-h-[520px] transform transition-all duration-700 hover:shadow-2xl">

                        {/* Massive Background Watermark */}
                        <div key={`watermark-${activeSlide}`} className="absolute right-6 top-2 text-[10rem] sm:text-[12rem] font-extrabold text-white/10 select-none pointer-events-none font-sans leading-none transition-all duration-700 animate-scale-in">
                            {current.id}
                        </div>

                        {/* Slider Content Transition Wrapper with key activeSlide to trigger mount animation */}
                        <div key={`content-${activeSlide}`} className="relative z-10 flex-grow flex flex-col justify-center animate-fade-in-up">
                            <h3 className="text-white font-extrabold text-xl sm:text-2xl lg:text-[32px] lg:leading-tight tracking-wide mb-5 font-sans">
                                {current.title}
                            </h3>
                            <p className="text-white/85 text-sm sm:text-[17.5px] leading-relaxed font-normal mb-8 max-w-xl">
                                {current.description}
                            </p>
                        </div>

                        {/* Pagination Bullet Indicators */}
                        <div className="relative z-10 flex items-center space-x-2.5 pt-4">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleDotClick(index)}
                                    className={`h-2.5 rounded-full transition-all duration-500 focus:outline-none cursor-pointer ${activeSlide === index
                                            ? "w-8 bg-white shadow-sm"
                                            : "w-2.5 bg-white/40 hover:bg-white/70"
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>

                    </div>

                    {/* Right Card: High-Fidelity Single Deal Image (Now slightly smaller: lg:col-span-5) */}
                    <div className="lg:col-span-5 bg-white rounded-2xl p-4 shadow-lg border border-slate-100 overflow-hidden z-90 w-full flex items-center justify-center">
                        <div className="relative w-full overflow-hidden rounded-xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/11] group bg-slate-100">
                            <img
                                key={`image-${activeSlide}`}
                                src={current.image}
                                alt={current.title}
                                className="w-full h-full object-cover transform transition-transform duration-[4000ms] ease-out group-hover:scale-105 animate-scale-in"
                                loading="lazy"
                            />
                            {/* Subtle brand teal wash overlay for premium blending */}
                            <div className="absolute inset-0 bg-brand-teal/5 mix-blend-multiply opacity-25 pointer-events-none" />
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default DealsSection;
