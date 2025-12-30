import { Suspense } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import PricingOptions from "./components/pricingOptions/PricingOptions";

function App() {
  const pricingPromise = fetch("pricing.json").then((res) => res.json());
  return (
    <>
      <NavBar></NavBar>
      <Suspense
        fallback={<span className="loading loading-bars loading-lg"></span>}
      >
        <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
      </Suspense>
    </>
  );
}

export default App;
