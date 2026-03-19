import Hero from "./Hero";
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