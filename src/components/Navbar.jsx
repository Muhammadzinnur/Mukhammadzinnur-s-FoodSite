import { useState } from "react";

const LEFT_LINKS = ["SHOP", "ALWAYS PAN"];
const RIGHT_LINKS = ["MISSION", "FAQS"];
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 bg-white border-b border-gray-100"
      style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
        <div className="hidden md:flex gap-8">
          {LEFT_LINKS.map((item) => (
            <a
              key={item}
              href="#"
              className="nav-link text-xs font-medium tracking-widest text-gray-700 hover:text-black"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <span className="font-playfair text-2xl font-normal tracking-wide text-gray-900">
            Our Place
          </span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          {RIGHT_LINKS.map((item) => (
            <a
              key={item}
              href="#"
              className="nav-link text-xs font-medium tracking-widest text-gray-700 hover:text-black"
            >
              {item}
            </a>
          ))}

          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer"
            style={{ background: "#c87a5a" }}
          >
            M
          </div>
        </div>

        <button
          className="md:hidden ml-auto text-gray-700 text-xl"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium tracking-widest text-gray-700"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
