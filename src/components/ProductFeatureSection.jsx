import React, { useState } from "react";
import skavarodka from "../assets/skavarodka.png";
import { SWATCHES } from "../constans";

const ProductFeatureSection = () => {
  const [activeSwatch, setActiveSwatch] = useState(0);

  return (
    <section className="py-20 bg-[#faf8f4]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row">
          <div className="w-full md:w-1/2">
            <h2 className="text-2xl font-bold text-center md:text-left">
              Designed for Everything and Always
            </h2>
            <p
              className="mt-5 text-center md:text-left text-gray-600 leading-relaxed"
              style={{ lineHeight: "1.9" }}
            >
              Modular lid to release & trap steam
            </p>
            <p
              className="mt-5 text-center md:text-left text-gray-600 leading-relaxed"
              style={{ lineHeight: "1.9" }}
            >
              Exclusive, ceramic nonstick made without PFOAs & PTFEs
            </p>
            <p
              className="mt-5 text-center md:text-left text-gray-600 leading-relaxed"
              style={{ lineHeight: "1.9" }}
            >
              2 easy-pour spouts
            </p>
            <div className="mt-5 flex flex-col gap-5 md:flex-row">
              <button
                className={`w-6 h-6 rounded-full border-2 ${activeSwatch === 0 ? "border-black" : ""}`}
                style={{
                  background: SWATCHES[0].color,
                  borderColor: activeSwatch === 0 ? "#333" : "transparent",
                }}
                onClick={() => setActiveSwatch(0)}
              />
              <button
                className={`w-6 h-6 rounded-full border-2 ${activeSwatch === 1 ? "border-black" : ""}`}
                style={{
                  background: SWATCHES[1].color,
                  borderColor: activeSwatch === 1 ? "#333" : "transparent",
                }}
                onClick={() => setActiveSwatch(1)}
              />
              <button
                className={`w-6 h-6 rounded-full border-2 ${activeSwatch === 2 ? "border-black" : ""}`}
                style={{
                  background: SWATCHES[2].color,
                  borderColor: activeSwatch === 2 ? "#333" : "transparent",
                }}
                onClick={() => setActiveSwatch(2)}
              />
              <button
                className={`w-6 h-6 rounded-full border-2 ${activeSwatch === 3 ? "border-black" : ""}`}
                style={{
                  background: SWATCHES[3].color,
                  borderColor: activeSwatch === 3 ? "#333" : "transparent",
                }}
                onClick={() => setActiveSwatch(3)}
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <img
              src={skavarodka}
              alt="Skagerod Klassisk"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFeatureSection;
