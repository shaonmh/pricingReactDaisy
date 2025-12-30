import React from "react";

const DaisyPricing = ({ pricing }) => {
  return (
    <div>
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          {pricing.popular && (
            <span className="badge badge-xs badge-warning">Most Popular</span>
          )}
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">{pricing.name}</h2>
            <span className="text-xl">Tk. {pricing.price}/Month</span>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-xs">
            {pricing.features.map((feature) => (
              <li>{feature}</li>
            ))}
          </ul>
          <div className="mt-6">
            <button className="btn btn-primary btn-block">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DaisyPricing;
