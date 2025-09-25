import React from "react";

import Main from "./main/Main";
import Sales from "./sales/Sales";
import Category from "./category/Category";
import BestProduct from "./bestProducts/BestProduct";
import Hero from "./heroSection/Hero";
import OurProducts from "./ourProducts/OurProducts";
import Arrivals from "./arrivals/Arrivals";
import Services from "./services/Services";

const HomePage = () => {
  return (
    <div>
      <Main />
      <Sales />
      <Category />
      <BestProduct />
      <Hero />
      <OurProducts />
      <Arrivals />
      <Services />
    </div>
  );
};

export default HomePage;
