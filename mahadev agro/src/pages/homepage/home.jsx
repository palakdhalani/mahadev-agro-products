import React from "react";
import Hero from "./hero";
import VideoSection from "./video";
import ProductsSection from "./products";
import DealsSection from "./deals";
import IconSection from "./iconsection";
import LatestNews from "./latestnews";
import Testimonials from "./testimonials";

const Home = () => {
  return (
    <>
      <Hero />
      <VideoSection />
      <ProductsSection />
      <DealsSection />
      <IconSection />
      <LatestNews />
      <Testimonials />
    </>
  );
};

export default Home;