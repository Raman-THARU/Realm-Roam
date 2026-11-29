import React from "react";
import Hero from "../Components/Hero";
import About from "./About";
import Contact  from "./Contact";
import Offers from "./Offers";
import Destinations from "./Destinations";
import Packages from "./Packages";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Destinations/>
      <Packages/>
      <Offers/>
      <Contact/>      
    </>
);
}

export default Home;
