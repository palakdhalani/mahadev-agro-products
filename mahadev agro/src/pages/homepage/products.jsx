import React from "react";

const ProductsSection = () => {
  const products = [
    {
      name: "Rice",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Rice-Category.jpg",
      highlight: false
    },
    {
      name: "Pulses & Lentils",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Pulses-And-Lentils-Category.jpg",
      highlight: false
    },
    {
      name: "Spices",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Spices-Category.jpg",
      highlight: false
    },
    {
      name: "Grains",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Gains-Category.jpg",
      highlight: false
    },
    {
      name: "Animal Feed",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Animal-Feed-Category.jpg",
      highlight: false
    },
    {
      name: "Oil Seeds",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Oil-Seeds-Category.jpg",
      highlight: false
    },
    {
      name: "Agri Products",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Agri-Products-Category.jpg",
      highlight: true
    },
    {
      name: "Flour",
      image: "https://cdn-fhnig.nitrocdn.com/ylpWhcdOviTAgEAzLghIxskrlWPvdxbL/assets/images/optimized/rev-ecabd5d/wingsimpex.com/wp-content/uploads/2021/09/Flour-Category.jpg",
      highlight: false
    }
  ];

  return (
    <section className="bg-slate-50 py-24 sm:py-32 overflow-hidden relative bg-[radial-gradient(#ECF0F4_1px,transparent_1px)] [background-size:20px_20px] border-t border-slate-100">
      
      {/* Absolute decorative blurred gradient elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title Section */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-brand-cyan text-xs sm:text-[13px] font-black tracking-[0.2em] uppercase block mb-3 font-sans">
            Our Products
          </span>
          <h2 className="text-brand-teal font-extrabold text-3xl sm:text-[40px] sm:leading-tight tracking-wide font-sans uppercase">
            What We Trade
          </h2>
        </div>

        {/* 8 Products Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
          {products.map((item, index) => (
            <div 
              key={index}
              className="group relative rounded-2xl aspect-[4/3] w-full overflow-visible shadow-md hover:shadow-xl transition-all duration-300 bg-white"
            >
              {/* Outer Image frame with hover scale micro-animations */}
              <div className="w-full h-full rounded-2xl overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Soft dark gradient wash over crops for text readability overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />
              </div>

              {/* Floating bottom edge overlap white label card */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[85%] bg-white rounded-2xl py-3.5 shadow-md border border-slate-100 flex items-center justify-center z-10 transition-all duration-300 transform group-hover:shadow-lg group-hover:-translate-y-1">
                <span className={`text-[15.5px] sm:text-[16px] font-black tracking-wide font-sans text-center uppercase select-none transition-colors duration-300 ${
                  item.highlight 
                    ? "text-brand-cyan group-hover:text-brand-cyan/85" 
                    : "text-brand-teal group-hover:text-brand-cyan"
                }`}>
                  {item.name}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductsSection;
