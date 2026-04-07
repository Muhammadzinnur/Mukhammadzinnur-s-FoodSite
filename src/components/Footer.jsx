import { useState } from "react";

const FOOTER_LINKS = {
  SHOP: [
    "Main Plates",
    "Side Bowls",
    "Drinking Glasses",
    "Family Dinner Bundle",
  ],
  COMPANY: [
    "Mission",
    "FAQs",
    "Contact Us",
    "Returns",
    "Bulk Orders",
    "Careers",
  ],
  SOCIAL: ["Instagram", "Twitter"],
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer style={{ background: "#6b6b52", color: "white" }}>
      <div className="max-w-7xl mx-auto px-12 py-16 grid md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-xl font-bold mb-3">Keep in touch</h3>
          <p
            className="text-sm mb-8 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Be the first to know about new collections, special events, and
            whats going on at Our Place.
          </p>

          {submitted ? (
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
              You have successfully subscribed.
            </p>
          ) : (
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{
                background: "rgba(255,255,255,0.12)",
                borderRadius: "2px",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: "rgba(255,255,255,0.6)" }}
              />
              <button
                onClick={handleSubmit}
                className="text-xs font-semibold tracking-widest uppercase ml-4"
                style={{ color: "rgba(255,255,255,0.9)" }}
              >
                SUBMIT
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <p
                className="text-xs font-bold tracking-widest uppercase mb-5"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {section}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors"
                      style={{ color: "rgba(255,255,255,0.75)" }}
                      onMouseOver={(e) => (e.target.style.color = "white")}
                      onMouseOut={(e) =>
                        (e.target.style.color = "rgba(255,255,255,0.75)")
                      }
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-3 mt-4">
            <p
              className="text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              YOU ARE IN
            </p>
            <div className="flex gap-3">
              <div
                className="w-10 h-7 flex items-center justify-center text-xs font-bold"
                style={{
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "2px",
                }}
                title="United States"
              >
                US
              </div>
              <div
                className="w-10 h-7 flex items-center justify-center text-xs font-bold"
                style={{
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "2px",
                }}
                title="Canada"
              >
                CA
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
      >
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
          © Our Place 2021
        </p>

        <div className="flex gap-6">
          {["Copyright 2021", "Privacy", "Terms", "Returns"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
