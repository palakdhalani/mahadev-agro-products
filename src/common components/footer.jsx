import React from "react";
import logoImg from "../assets/logo.jpeg";

// Subtle trade world map background SVG pattern (cohesive layout)
const FooterMapSVG = () => (
  <svg
    viewBox="0 0 1000 420"
    className="absolute inset-0 w-full h-full object-cover opacity-[0.04] sm:opacity-[0.05] select-none pointer-events-none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="footerDotPattern" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#0E4F73" />
      </pattern>
    </defs>
    <path
      d="M80 80h80l40 20h40l30-20h60l10 30-20 40-10 10-10 30-30 20-20 30h-40l-20-40-10-10-40-10-20-40v-30l20-10z"
      fill="url(#footerDotPattern)"
    />
    <path
      d="M240 220l30 20h30l20 20-15 30-25 50-20 40-10 20h-20l-10-20-10-50 10-40 20-50z"
      fill="url(#footerDotPattern)"
    />
    <path
      d="M250 30l30 10 20 30-10 30-45-10-15-30 20-30z"
      fill="url(#footerDotPattern)"
    />
    <path
      d="M400 60h260l80 20 40 40 40 10-10 30-30 10-20 30-40 10-30 30-50-10-40 30h-40l-30-20-35-10-15 20-30 10-45-20-15-40 20-40-10-30 15-20 25-10z"
      fill="url(#footerDotPattern)"
    />
    <path
      d="M430 180l40-10h60l40 30 20 30-10 40-30 50-20 30-20-10v-30l-20-30-30-30-30-30z"
      fill="url(#footerDotPattern)"
    />
    <path
      d="M750 280l30 10 30-10 20 20-15 30-35 20-40-10-20-30 30-30z"
      fill="url(#footerDotPattern)"
    />
  </svg>
);

const Footer = () => {
  const products = [
    "Rice",
    "Pulses & Lentils",
    "Spices",
    "Grains",
    "Animal Feed",
    "Oil Seeds",
    "Agri Products",
    "Flour",
    "All Products",
  ];

  const quickLinks = [
    "Home",
    "Products",
    "About Us",
    "Gallery",
    "Contact Us",
    "Vendor Registration",
    "Careers",
    "Terms Of Use",
    "Privacy Policy",
  ];

  const visitorCount = "8997666"; // Exact number matching the screenshot

  const shareButtons = [
    {
      id: "facebook",
      bg: "bg-[#1877F2] hover:bg-[#1877F2]/90",
      icon: (
        <svg className="w-6.5 h-6.5 fill-white" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
    },
    {
      id: "twitter",
      bg: "bg-[#1DA1F2] hover:bg-[#1DA1F2]/90",
      icon: (
        <svg className="w-6.5 h-6.5 fill-white" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
    },
    {
      id: "linkedin",
      bg: "bg-[#0077B5] hover:bg-[#0077B5]/90",
      icon: (
        <svg className="w-6.5 h-6.5 fill-white" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      id: "pinterest",
      bg: "bg-[#BD081C] hover:bg-[#BD081C]/90",
      icon: (
        <svg className="w-6.5 h-6.5 fill-white" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.946-.199-2.384.041-3.41.218-.921 1.408-5.937 1.408-5.937s-.359-.719-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.168 1.777 2.168 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.211-.174.256-.404.151-1.521-.707-2.472-2.931-2.472-4.717 0-3.847 2.795-7.378 8.06-7.378 4.232 0 7.521 3.018 7.521 7.043 0 4.207-2.651 7.592-6.334 7.592-1.239 0-2.408-.644-2.808-1.409 0 0-.615 2.34-.765 2.924-.277 1.062-1.028 2.394-1.533 3.214C9.9 23.003 10.941 23 12.017 23c6.621 0 11.988-5.367 11.988-11.987C24.005 5.367 18.638 0 12.017 0z" />
        </svg>
      ),
    },
    {
      id: "skype",
      bg: "bg-[#00AFF0] hover:bg-[#00AFF0]/90",
      icon: (
        <svg className="w-6.5 h-6.5 fill-white" viewBox="0 0 24 24">
          <path d="M23.298 12.67c.07-.37.106-.755.106-1.15 0-5.836-4.66-10.57-10.41-10.57-.406 0-.806.027-1.196.084C10.73.344 9.426 0 8.026 0 3.593 0 0 3.65 0 8.156c0 1.424.36 2.747 1.01 3.84a10.237 10.237 0 00-.106 1.156c0 5.835 4.66 10.57 10.41 10.57.406 0 .806-.027 1.196-.084 1.07.69 2.373 1.034 3.774 1.034 4.433 0 8.026-3.65 8.026-8.156 0-1.424-.36-2.748-1.01-3.846zM11.96 18.232c-3.13 0-5.116-1.637-5.116-3.237 0-.756.55-1.306 1.258-1.306.966 0 1.164.55 1.764 1.34.82 1.077 2.19 1.34 3.09 1.34 1.635 0 2.593-.836 2.593-1.848 0-2.457-7.25-1.503-7.25-5.918 0-2.072 1.83-3.87 5.05-3.87 2.622 0 4.62 1.34 4.62 2.69 0 .727-.52 1.307-1.285 1.307-.82 0-1.092-.55-1.636-1.206-.792-.934-1.99-1.206-2.92-1.206-1.5 0-2.318.727-2.318 1.606 0 2.19 7.25 1.238 7.25 5.86 0 2.453-2.07 3.942-5.1 3.942z" />
        </svg>
      ),
    },
    {
      id: "telegram",
      bg: "bg-[#0088CC] hover:bg-[#0088CC]/90",
      icon: (
        <svg className="w-6.5 h-6.5 fill-white" viewBox="0 0 24 24">
          <path d="M23.91 3.012a.854.854 0 00-.773-.131L.823 11.235a.861.861 0 00-.1.1.884.884 0 00-.012 1.488l5.228 3.518a.868.868 0 00.93.044l12.443-7.925a.3.3 0 01.423.411L9.657 16.58a.873.873 0 00-.236.438l-1.3 5.412a.859.859 0 001.62.45l2.673-4.5a.873.873 0 011.088-.262l6.236 3.118a.862.862 0 001.218-.65L23.99 3.862a.868.868 0 00-.08-.85z" />
        </svg>
      ),
    },
    {
      id: "whatsapp",
      bg: "bg-[#25D366] hover:bg-[#25D366]/90",
      icon: (
        <svg className="w-6.5 h-6.5 fill-white" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.731-1.456L0 24zm6.59-4.846c1.666.988 3.311 1.572 5.353 1.573 5.534 0 10.038-4.505 10.04-10.04.002-2.68-1.038-5.198-2.932-7.094s-4.417-2.938-7.1-2.94c-5.538 0-10.043 4.505-10.045 10.04-.001 2.109.56 4.169 1.627 5.96L1.7 21.847l5.147-1.353z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-white relative overflow-hidden pt-28 pb-0 border-t border-slate-100/90">
      {/* Subtle Dotted World Map Graphic */}
      <FooterMapSVG />

      {/* 1. Top Social Share Panel */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 py-12 border-b border-slate-100 mb-20 select-none">
          <span className="text-[#0E4F73] font-sans font-black text-[20px] sm:text-[23px] tracking-widest uppercase">
            Share It:
          </span>
          <div className="flex flex-wrap justify-center gap-4">
            {shareButtons.map((btn) => (
              <button
                key={btn.id}
                className={`${btn.bg} w-14 h-14 rounded-full flex items-center justify-center shadow-md transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer`}
                aria-label={`Share on ${btn.id}`}
              >
                {btn.icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main 4-Column Footer Area */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 md:gap-16 lg:gap-20 items-start">
          
          {/* Column 1: Logo & Company Contacts (3/12 span) */}
          <div className="lg:col-span-3 flex flex-col items-start">
            {/* Logo copy from navbar */}
            <a href="#" className="flex items-center gap-4 group select-none mb-10">
              <img
                src={logoImg}
                alt="Mahadev Agro Logo"
                className="h-18 sm:h-22 w-auto object-contain rounded-md transition-all duration-300 group-hover:scale-105"
              />
              <span className="text-[24px] sm:text-[28px] font-sans font-black text-[#0E4F73] group-hover:text-[#00AEEF] transition-colors duration-300 tracking-wider uppercase">
                Mahadev Agro
              </span>
            </a>

            {/* Address List with Cyan SVGs */}
            <ul className="space-y-6 text-[17px] sm:text-[18.5px] text-slate-600 font-sans leading-relaxed">
              {/* Pin Address */}
              <li className="flex items-start gap-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00AEEF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-7.5 h-7.5 flex-shrink-0 mt-1"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  538-539, The City Centre, Raiya Road, Near Race Course Ring Road, Rajkot, Gujarat
                  (India) - 360007.
                </span>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00AEEF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-7.5 h-7.5 flex-shrink-0"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+919265874582" className="hover:text-[#00AEEF] transition-colors font-bold text-slate-800">
                  +91 92658 74582
                </a>
              </li>

              {/* WhatsApp */}
              <li className="flex items-center gap-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00AEEF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-7.5 h-7.5 flex-shrink-0"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <a
                  href="https://wa.me/919265874582"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00AEEF] transition-colors font-bold text-slate-800"
                >
                  +91 92658 74582
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center gap-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00AEEF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-7.5 h-7.5 flex-shrink-0"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href="mailto:info@mahadevagro.com" className="hover:text-[#00AEEF] transition-colors font-semibold">
                  info@mahadevagro.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Our Products (3/12 span) */}
          <div className="lg:col-span-3">
            <h3 className="text-[#0E4F73] font-sans font-black text-[24px] sm:text-[27px] tracking-wide mb-10 uppercase">
              Our Products
            </h3>
            <ul className="space-y-4.5">
              {products.map((prod, idx) => (
                <li key={idx}>
                  <a
                    href="#"
                    className="group/link flex items-center gap-3 text-[17.5px] sm:text-[19px] font-sans font-bold text-slate-600 hover:text-[#00AEEF] hover:translate-x-2.5 transition-all duration-300"
                  >
                    {/* Small Cyan Bullet Triangle */}
                    <svg
                      className="w-3.5 h-3.5 text-[#00AEEF] flex-shrink-0 transform transition-transform group-hover/link:translate-x-1"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>{prod}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links (3/12 span) */}
          <div className="lg:col-span-3">
            <h3 className="text-[#0E4F73] font-sans font-black text-[24px] sm:text-[27px] tracking-wide mb-10 uppercase">
              Quick Links
            </h3>
            <ul className="space-y-4.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href="#"
                    className="group/link flex items-center gap-3 text-[17.5px] sm:text-[19px] font-sans font-bold text-slate-600 hover:text-[#00AEEF] hover:translate-x-2.5 transition-all duration-300"
                  >
                    {/* Small Cyan Bullet Triangle */}
                    <svg
                      className="w-3.5 h-3.5 text-[#00AEEF] flex-shrink-0 transform transition-transform group-hover/link:translate-x-1"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Brochure & Visitors (3/12 span) */}
          <div className="lg:col-span-3 flex flex-col items-start">
            {/* Header 1 */}
            <h3 className="text-[#0E4F73] font-sans font-black text-[24px] sm:text-[27px] tracking-wide mb-10 uppercase">
              Download Brochure
            </h3>

            {/* High-Fidelity Striped Brochure Card */}
            <div className="w-full max-w-[360px] h-[165px] bg-[#00AEEF] bg-[linear-gradient(90deg,transparent_50%,rgba(255,255,255,0.06)_50%)] bg-[size:10px_100%] rounded-lg p-6 flex items-center justify-between text-white shadow-md relative overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1 cursor-pointer select-none group mb-10">
              
              {/* Paper Brochure Mockup Sheet (Left) */}
              <div className="w-[76px] h-[106px] bg-white rounded-[2px] shadow-md transform -rotate-6 flex flex-col justify-between p-2.5 relative border border-slate-100 flex-shrink-0 select-none">
                {/* Tiny Logo inside brochure */}
                <img
                  src={logoImg}
                  alt="Mahadev Agro Logo"
                  className="w-11 h-auto object-contain rounded-[1px] opacity-90 mx-auto"
                />

                {/* Brochure Text Detail */}
                <div className="text-left font-sans mt-0.5 leading-none">
                  <span className="block text-[7px] font-extrabold text-slate-800 tracking-tighter uppercase leading-none">
                    Mahadev Agro
                  </span>
                  <span className="block text-[7px] font-bold text-slate-500 tracking-tighter uppercase leading-none mt-[1.5px]">
                    Brochure
                  </span>
                  <span className="block text-[7.5px] font-black text-[#00AEEF] tracking-tighter leading-none mt-[1.5px]">
                    2022
                  </span>
                </div>
              </div>

              {/* Download Action Section (Right) */}
              <div className="flex flex-col items-center flex-grow pl-4 text-center justify-center">
                {/* Download Circle Icon with Down Arrow */}
                <div className="w-13 h-13 rounded-full bg-slate-900 flex items-center justify-center shadow-sm transform group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
                  </svg>
                </div>
                {/* Download Label */}
                <span className="text-white font-sans font-black text-[15px] tracking-wider uppercase mt-3.5 leading-none">
                  Download Now
                </span>
              </div>
            </div>

            {/* Header 2 */}
            <h3 className="text-[#0E4F73] font-sans font-black text-[24px] sm:text-[27px] tracking-wide mb-6 uppercase">
              Website Visitors
            </h3>

            {/* Visitors Counter Odometer */}
            <div className="flex items-center gap-2 mt-1">
              {visitorCount.split("").map((digit, idx) => (
                <span
                  key={idx}
                  className="bg-gradient-to-b from-[#333] to-[#151515] text-white px-2.5 py-1.5 sm:px-4.5 sm:py-3 rounded-md sm:rounded-lg font-mono font-black text-lg sm:text-[25px] tracking-widest shadow-[inset_0_2.5px_5px_rgba(0,0,0,0.7)] border border-neutral-800 select-none"
                >
                  {digit}
                </span>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* 3. Bottom Sub-Footer Bar */}
      <div className="bg-[#091D34] py-10 relative z-10 border-t border-white/5 select-none">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            
            {/* Copyright Block */}
            <div className="text-white/70 font-sans text-[16px] sm:text-[17px] font-medium">
              © Copyright 2026 <span className="text-white font-semibold">Mahadev Agro</span> | All Rights Reserved | Website by{" "}
              <a
                href="https://addvantage.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#00AEEF] transition-colors font-bold"
              >
                Addvantage
              </a>
            </div>

            {/* Sub-Footer Brand Socials */}
            <div className="flex items-center gap-4">
              {[
                { label: "Google", icon: "G" },
                { label: "Facebook", icon: "f" },
                { label: "Instagram", icon: "📸" },
                { label: "LinkedIn", icon: "in" },
                { label: "Twitter", icon: "🐦" },
                { label: "YouTube", icon: "▶" }
              ].map((soc, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 rounded-full bg-white/5 hover:bg-[#00AEEF] text-white/65 hover:text-white flex items-center justify-center text-base font-semibold font-sans transition-all duration-300 hover:scale-110 active:scale-95 border border-white/5 hover:border-transparent"
                  aria-label={soc.label}
                >
                  {soc.icon}
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
