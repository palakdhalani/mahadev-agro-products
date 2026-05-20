import React, { useState, useEffect } from "react";
import logoImg from "../assets/logo.jpeg";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll background effect for premium feel
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const productCategories = [
    { name: "Agro Seeds", desc: "High-yield hybrid seeds" },
    { name: "Organic Fertilizers", desc: "100% eco-friendly soil nutrients" },
    { name: "Crop Protection", desc: "Advanced bio-pesticides" },
    { name: "Irrigation Systems", desc: "Smart water saving tools" },
    { name: "Farming Tools", desc: "Modern agricultural hardware" }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 py-3"
            : "bg-white py-4 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo Section */}
            <a href="#" className="flex items-center gap-2.5 group transition-transform active:scale-95 flex-shrink-0 select-none">
              <img
                src={logoImg}
                alt="Mahadev Agro Logo"
                className="h-11 w-auto object-contain rounded-md transition-all duration-300 group-hover:scale-105"
              />
              <span className="text-[15px] font-black text-brand-teal group-hover:text-brand-cyan transition-colors duration-300 tracking-wider font-sans uppercase">
                Mahadev Agro
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <a
                href="#"
                className="text-[15px] font-semibold text-brand-teal hover:text-brand-cyan transition-all duration-250 relative py-1"
              >
                Home
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-cyan rounded-full"></span>
              </a>

              {/* Products Dropdown Trigger */}
              <div className="relative group py-1">
                <button className="flex items-center text-[15px] font-medium text-slate-600 hover:text-brand-teal transition-colors duration-200 cursor-pointer select-none">
                  <span>Products</span>
                  <svg
                    className="w-3.5 h-3.5 ml-1 text-slate-400 group-hover:text-brand-teal group-hover:rotate-180 transition-transform duration-300"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {/* Products Dropdown Panel (Animated Grid) */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden transform scale-95 opacity-0 pointer-events-none group-hover:scale-100 group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 origin-top z-50">
                  <div className="p-4 bg-slate-50 border-b border-slate-100">
                    <h4 className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Our Categories</h4>
                  </div>
                  <div className="p-2 space-y-1">
                    {productCategories.map((item, index) => (
                      <a
                        key={index}
                        href="#"
                        className="flex flex-col p-2.5 rounded-lg hover:bg-slate-50 transition-colors duration-150 group/item"
                      >
                        <span className="text-[14.5px] font-medium text-slate-800 group-hover/item:text-brand-teal transition-colors duration-150">
                          {item.name}
                        </span>
                        <span className="text-[12px] text-slate-500 font-light mt-0.5">
                          {item.desc}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="#"
                className="text-[15px] font-medium text-slate-600 hover:text-brand-teal transition-colors duration-200 py-1"
              >
                About Us
              </a>

              <a
                href="#"
                className="text-[15px] font-medium text-slate-600 hover:text-brand-teal transition-colors duration-200 py-1"
              >
                Gallery
              </a>

              <a
                href="#"
                className="group text-[15px] font-semibold text-slate-600 hover:text-brand-teal transition-all duration-200 py-1 relative"
              >
                Contact Us
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-cyan rounded-full group-hover:w-full transition-all duration-200"></span>
              </a>
            </nav>

            <div className="hidden lg:flex items-center">
              {/* Divider */}
              <div className="h-6 w-px bg-slate-200 mr-6"></div>

              {/* Send Inquiry CTA Button (Matches screenshot exactly) */}
              <a
                href="#inquiry"
                className="flex items-center gap-3.5 py-2 px-1 text-[#0E4F73] hover:text-[#00AEEF] group transition-all duration-300 transform active:scale-95 font-sans cursor-pointer select-none"
              >
                {/* Square Overlapping Speech Bubbles SVG Icon - Exact Screenshot Shape */}
                <svg
                  className="w-7 h-7 transition-transform duration-300 group-hover:scale-110 flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Back Speech Bubble (Dark Blue) */}
                  <path
                    d="M9 8h13v10h-3l4 4v-4H9V8z"
                    fill="#0E4F73"
                  />
                  {/* Front Speech Bubble (Cyan) */}
                  <path
                    d="M3 3h13v10H7l-4 4V3z"
                    fill="#00AEEF"
                  />
                </svg>
                <span className="text-[18px] font-extrabold tracking-wide font-sans">
                  Send Inquiry
                </span>
              </a>
            </div>

            {/* Mobile Hamburguer Trigger */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-black hover:bg-slate-50 transition-colors duration-200 select-none cursor-pointer"
                aria-label="Toggle menu"
              >
                <svg className="h-6.5 w-6.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-[9998] bg-slate-900/40 backdrop-blur-xs lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[9999] w-80 max-w-sm bg-white shadow-2xl p-6 lg:hidden transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <img
              src={logoImg}
              alt="Mahadev Agro Logo"
              className="h-8 w-auto object-contain rounded-sm"
            />
            <span className="text-[14px] font-bold text-slate-800 uppercase tracking-wide">
              Mahadev Agro
            </span>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-lg text-slate-500 hover:text-brand-teal hover:bg-slate-50 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Menu Links */}
        <div className="py-6 space-y-4 overflow-y-auto max-h-[calc(100vh-160px)]">
          <a
            href="#"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-[16px] font-semibold text-brand-teal hover:text-brand-cyan transition-colors"
          >
            Home
          </a>

          {/* Products Collapsible Link */}
          <div className="space-y-2">
            <button
              onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
              className="flex items-center justify-between w-full text-[16px] font-semibold text-slate-700 hover:text-brand-teal transition-colors"
            >
              <span>Products</span>
              <svg
                className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                  isMobileProductsOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Products Collapsible Drawer Content */}
            {isMobileProductsOpen && (
              <div className="pl-4 space-y-2.5 border-l border-slate-200 mt-2 transition-all duration-200">
                {productCategories.map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-[14.5px] font-medium text-slate-600 hover:text-brand-teal transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-[16px] font-semibold text-slate-700 hover:text-brand-teal transition-colors"
          >
            About Us
          </a>

          <a
            href="#"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-[16px] font-semibold text-slate-700 hover:text-brand-teal transition-colors"
          >
            Gallery
          </a>

          <a
            href="#"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-[16px] font-semibold text-slate-700 hover:text-brand-teal transition-colors"
          >
            Contact Us
          </a>

          {/* Separator */}
          <div className="h-px bg-slate-200 my-4" />

          {/* Send Inquiry Button */}
          <a
            href="#inquiry"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3.5 py-3 px-4 w-full text-[#0E4F73] hover:text-[#00AEEF] transition-all duration-300 group font-sans select-none"
          >
            <svg
              className="w-7 h-7 transition-transform duration-300 group-hover:scale-110 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Back Speech Bubble (Dark Blue) */}
              <path
                d="M9 8h13v10h-3l4 4v-4H9V8z"
                fill="#0E4F73"
              />
              {/* Front Speech Bubble (Cyan) */}
              <path
                d="M3 3h13v10H7l-4 4V3z"
                fill="#00AEEF"
              />
            </svg>
            <span className="text-[18px] font-extrabold tracking-wide">Send Inquiry</span>
          </a>
        </div>
      </div>
    </>
  );
}
