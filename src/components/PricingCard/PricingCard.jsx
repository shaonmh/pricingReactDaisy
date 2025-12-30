import React from "react";
import { CircleCheckBig } from "lucide-react";

const PricingCard = ({ pricing }) => {
  return (
    <div className="border flex flex-col bg-emerald-600 p-8 m-4  rounded-lg">
      <div>
        <h2 className="text-5xl mb-1 ">{pricing.name} </h2>
        <h3 className="text-2xl mb-2">Tk {pricing.price}/Month</h3>
      </div>
      <div>
        <p>{pricing.description}</p>
      </div>
      <div className="bg-emerald-800 p-3 rounded-2xl my-4 flex-1">
        {pricing.features.map((feature, index) => (
          <p key={index} className="flex gap-4 py-2">
            {" "}
            <CircleCheckBig />
            {feature}
          </p>
        ))}
      </div>
      <button className="btn btn-block">Get Started</button>
    </div>
  );
};

export default PricingCard;
