// import React from 'react'
// import Home from './Home'
// import Awards from './Awards'
// import Stats from './Stats'
// import Pricing from './Pricing'
// import Education from './Education'
// import OpenAccount from "../OpenAccount"
// import Navbar from "../Navbar";
// import Footer from "../Footer";
// function HomePage() {
//   return (
//     <>
//     <Navbar/>
//      <Home/>
//      <Awards/>
//      <Stats/>
//      <Pricing/>
//      <Education/>
//      <OpenAccount/>
//      <Footer/>
//     </>
//   )
// }

// export default HomePage

import Hero from "./Home";
import Awards from "./Awards";
import HomePricing from "./Pricing";
import OpenAccount from "../OpenAccount";

export default function HomePage({ navigate }) {
  return (
    <>
      <Hero navigate={navigate} />
      <Awards />
      <HomePricing navigate={navigate} />
      <OpenAccount navigate={navigate} />
    </>
  );
}