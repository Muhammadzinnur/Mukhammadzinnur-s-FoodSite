import React from "react";
import icon1 from "../assets/icon1 (2).png";
import icon2 from "../assets/ikon2.png";
import icon3 from "../assets/ikon3.png";
import icon4 from "../assets/ikon4.png";

const PRODUCTS = [
  {
    id: "side-bowls",
    name: "SIDE BOWLS",
    subtitle: "SET OF 4: $45",
    desc: "Hand-painted ceramic stackable bowls, designed for cooking, eating and serving.",
    icon: icon1,
    colors: ["#e8e8e8", "#c0533a", "#9e9e9e", "#2c2c2c"],
  },
  {
    id: "drinking-glasses",
    name: "DRINKING GLASSES",
    subtitle: "SET OF 4: $55",
    desc: "Hand-made and stackable. Made from recycled glass and natural sand. Naturally colored, without dyes.",
    icon: icon2,
    colors: ["#c87a5a", "#5a7a5a", "#4a5a7a", "#2c2c2c"],
  },
  {
    id: "main-plates",
    name: "MAIN PLATES",
    subtitle: "SET OF 4: $55",
    desc: "Hand-painted porcelain plates, stackable and designed for big appetites.",
    icon: icon3,
    colors: ["#e8e8e8", "#c0533a", "#9e9e9e"],
  },
  {
    id: "always-pan",
    name: "ALWAYS PAN",
    subtitle: "$145",
    desc: "Thoughtfully designed to be the perfect size and shape to do the work of eight pieces of traditional cookware.",
    icon: icon4,
    colors: [
      "#e8a090",
      "#7a9cb8",
      "#4a7a5c",
      "#6b3a3a",
      "#c0533a",
      "#9e9e9e",
      "#c8bfb0",
      "#f0ede8",
    ],
  },
];

const ProductCard = ({ product }) => {
  return (
    <div className="product-card flex flex-col items-center text-center cursor-pointer">
      <div
        className="w-44 h-44 md:w-48 md:h-48 rounded-full flex items-center justify-center mb-4"
        style={{ background: "#f0ebe3" }}
      >
        <img
          src={product.icon}
          alt={product.name}
          className="w-50 h-50 object-contain "
        />
      </div>

      <p className="text-xs font-bold tracking-widest text-gray-800 mb-1">
        {product.name}
      </p>

      <p className="text-xs text-gray-500 mb-2">{product.subtitle}</p>

      <p className="text-xs text-gray-500 leading-relaxed mb-3 max-w-[160px]">
        {product.desc}
      </p>

      <div className="flex gap-2 justify-center flex-wrap">
        {product.colors.map((color, i) => (
          <div
            key={i}
            className="w-4 h-4 rounded-full border border-gray-200 cursor-pointer hover:scale-110 transition-transform"
            style={{ background: color }}
            title={color}
          />
        ))}
      </div>
    </div>
  );
};

const ProductGrid = () => {
  return (
    <section className="py-20" style={{ background: "#faf8f4" }}>
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl text-gray-900 mb-3 leading-snug">
            From curated essentials to
            <br />
            limited-run editions.
          </h2>
          <p className="text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
            We make products inspired by traditions — and were starting with one
            you might be familiar with: Dinner.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
