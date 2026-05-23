import React, { useState } from "react";
import HeroSection from "../components/HeroSection";
import HomeMenu from "../components/HomeMenu";
import FoodDisplay from "../components/FoodDisplay";

const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <>
      <HeroSection />
      <HomeMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
    </>
  );
};

export default Home;
