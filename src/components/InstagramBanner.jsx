import React from "react";
import instagramFoodpic from "../assets/sectionpic2.jpg";
import instagramPanpic from "../assets/sectionpic.jpg";

const InstagramBanner = () => {
  return (
    <section className="grid grid-cols-3" style={{ minHeight: "340px" }}>
      {/* Chap: taom rasmi */}
      <div
        className="bg-cover bg-center"
        style={{ backgroundImage: `url(${instagramFoodpic})` }}
      />

      {/* O'rta: matn */}
      <div
        className="flex flex-col items-center justify-center px-10 py-16 text-center"
        style={{ background: "#f5f0e8" }}
      >
        <p className="text-xs tracking-widest uppercase text-gray-400 mb-6">
          #DIRTYDISHES
        </p>

        <h3
          className="font-playfair text-2xl text-gray-800 leading-snug mb-8"
          style={{ fontStyle: "normal", fontWeight: "400" }}
        >
          A full sink is a sign of a great night.
          <br />
          <br />
          You wash, well dry.
        </h3>

        <button
          className="px-10 py-3 text-xs tracking-widest uppercase font-medium text-gray-700 border border-gray-400 hover:border-gray-700 transition-colors"
          style={{ borderRadius: 0, background: "transparent" }}
        >
          FOLLOW ALONG
        </button>
      </div>

      {/* O'ng: pan rasmi */}
      <div
        className="bg-cover bg-center"
        style={{ backgroundImage: `url(${instagramPanpic})` }}
      />
    </section>
  );
};

export default InstagramBanner;
