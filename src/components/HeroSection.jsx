import React from "react";
import heroBg from "../assets/hero background.jpg";

const HeroSection = () => {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "520px",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(240, 228, 210, 0.45)" }}
      />

      <div className="max-w-7xl mx-auto px-8 md:px-16 flex items-center justify-between min-h-[520px] relative z-10">
        <div className="fade-up max-w-xs">
          <p className="text-xs tracking-widest uppercase text-gray-600 mb-3 font-medium">
            MEET THE ALWAYS PAN
          </p>

          <h1 className="font-playfair text-5xl md:text-6xl text-gray-900 leading-tight mb-6">
            Your new
            <br />
            <span
              className="italic underline"
              style={{
                textDecorationColor: "#c0533a",
                textUnderlineOffset: "6px",
                textDecorationThickness: "2px",
              }}
            >
              skillet
            </span>
          </h1>

          <button
            className="px-6 py-3 text-white text-xs tracking-widest uppercase font-medium rounded-sm"
            style={{ background: "#c0533a" }}
          >
            SHOP THE ALWAYS PAN
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
