import React from 'react'
import HomePage from './landing_page/home/HomePage'
import Navbar from "../src/landing_page/Navbar";
import Footer from "../src/landing_page/Footer";
const App = () => {
  return (
    <div className=''>
      <Navbar/>
      <HomePage/>
      <Footer/>
    </div>
  )
}

export default App
// import { useState } from "react";
// import Navbar from "../src/landing_page/Navbar";
// import Footer from "../src/landing_page/Footer";
// import HomePage from "./landing_page/home/HomePage";
// import ProductsHero from "./landing_page/products/Hero";
// import Universe from "./landing_page/products/Universe";
// import AboutHero from "./landing_page/about/Hero";
// import About from "./landing_page/about/About";
// import Team from "./landing_page/about/Team";
// import PricingHeroPage from "./landing_page/pricing/Hero";
// import Pricing from "./landing_page/pricing/Pricing";
// import Brokerage from "./landing_page/pricing/Brokerage";
// import SupportHero from "./landing_page/support/Hero";
// import SupportPage from "./landing_page/support/SupportPage";
// import CreateTicket from "./landing_page/support/CreateTicket";
// import Signup from "./landing_page/signup/Signup";
// import OpenAccount from "../src/landing_page/OpenAccount";

// export default function App() {
//   const [currentPage, setCurrentPage] = useState("home");

//   const navigate = (page) => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const renderPage = () => {
//     switch (currentPage) {
//       case "home":
//         return <HomePage navigate={navigate} />;
//       case "products":
//         return (
//           <>
//             <ProductsHero />
//             <Universe />
//             <OpenAccount navigate={navigate} />
//           </>
//         );
//       case "about":
//         return (
//           <>
//             <AboutHero />
//             <About />
//             <Team />
//             <OpenAccount navigate={navigate} />
//           </>
//         );
//       case "pricing":
//         return (
//           <>
//             <PricingHeroPage />
//             <Pricing />
//             <Brokerage />
//             <OpenAccount navigate={navigate} />
//           </>
//         );
//       case "support":
//         return (
//           <>
//             <SupportHero />
//             <SupportPage />
//             <CreateTicket />
//           </>
//         );
//       case "signup":
//         return <Signup navigate={navigate} />;
//       default:
//         return <HomePage navigate={navigate} />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 font-sans">
//       {currentPage !== "signup" && (
//         <Navbar currentPage={currentPage} navigate={navigate} />
//       )}
//       <main>{renderPage()}</main>
//       {currentPage !== "signup" && <Footer navigate={navigate} />}
//     </div>
//   );
// }