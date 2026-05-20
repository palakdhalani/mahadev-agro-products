import React, { useState } from "react";

// Robust image component with fallback to high-fidelity Unsplash alternatives
const NewsImage = ({ src, fallbackSrc, alt }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (!failed) {
      setImgSrc(fallbackSrc);
      setFailed(true);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      className="w-full h-full object-cover transform transition-transform duration-[2000ms] group-hover:scale-105"
      loading="lazy"
    />
  );
};

const LatestNews = () => {
  const articles = [
    {
      id: 1,
      day: "15",
      month: "Oct",
      author: "Mahadevadmin",
      category: "News Update",
      title: "Special benefit to Indian Rice Exporters by GOI",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2022/06/wings-impex-rice-exporter.jpg",
      fallbackImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      day: "14",
      month: "Oct",
      author: "Mahadevadmin",
      category: "News Update",
      title: "New Foreign Trade Policy focuses on Agro-Products",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2022/06/wings-impex-foreign-trade-policy.jpg",
      fallbackImage: "https://images.unsplash.com/photo-1529321497405-1048ba8e0fe8?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      day: "13",
      month: "Oct",
      author: "Mahadevadmin",
      category: "News Update",
      title: "Egypt is the number one importer of Rice from India",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2022/06/wings-impex-rice-export-to-egypt.jpg",
      fallbackImage: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#00AEEF] text-xs sm:text-[13px] font-black tracking-[0.25em] uppercase block mb-3 font-sans">
            Industry Updates
          </span>
          <h2 className="text-[#0E4F73] font-sans font-extrabold text-3xl sm:text-[40px] tracking-wide uppercase">
            Latest News
          </h2>
        </div>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mx-auto items-stretch">
          {articles.map((article) => (
            <div
              key={article.id}
              className="flex flex-col rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-slate-100/50 group hover:shadow-[0_15px_35px_rgba(0,0,0,0.06)] transition-all duration-500"
            >
              {/* Image Container with Date Badge */}
              <div className="relative aspect-[16/11] overflow-hidden bg-slate-100">
                {/* Rectangular Date Badge (Top-Right) */}
                <div className="absolute top-0 right-0 bg-[#00AEEF] text-white py-2 px-3 sm:py-2.5 sm:px-4 text-center z-10 select-none min-w-[54px] sm:min-w-[64px] shadow-sm">
                  <span className="block text-lg sm:text-[22px] font-black font-sans leading-none">
                    {article.day}
                  </span>
                  <span className="block text-[10px] sm:text-[11px] font-bold font-sans tracking-widest uppercase mt-0.5 opacity-90">
                    {article.month}
                  </span>
                </div>

                <NewsImage
                  src={article.image}
                  fallbackSrc={article.fallbackImage}
                  alt={article.title}
                />
              </div>

              {/* Lower Text Content Block */}
              <div className="bg-[#F2F5F8] group-hover:bg-[#ECF0F4] p-6 sm:p-8 flex flex-col justify-between flex-grow transition-colors duration-500 rounded-b-xl border-t border-slate-100/30">
                
                {/* Meta Row: Author & Category */}
                <div>
                  <div className="flex items-center gap-6 mb-4 text-slate-500 font-semibold text-xs tracking-wider select-none">
                    {/* User Icon */}
                    <span className="flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 text-slate-400"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      {article.author}
                    </span>

                    {/* Folder/Category Icon */}
                    <span className="flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 text-slate-400"
                      >
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                      </svg>
                      {article.category}
                    </span>
                  </div>

                  {/* News Title */}
                  <h3 className="text-[#0E4F73] font-sans font-bold text-lg sm:text-[20px] leading-snug tracking-wide mb-6 group-hover:text-[#00AEEF] transition-colors duration-300">
                    {article.title}
                  </h3>
                </div>

                {/* READ MORE Call to Action */}
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[#0E4F73] font-sans font-black tracking-[0.15em] text-[11px] uppercase cursor-pointer hover:text-[#00AEEF] transition-colors duration-300 relative py-1">
                    Read More
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                    {/* Interactive hover underline indicator */}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00AEEF] transition-all duration-300 group-hover:w-full" />
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LatestNews;
