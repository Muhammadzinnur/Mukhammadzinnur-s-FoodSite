const PRESS_ITEMS = [
    {
      name: "bon appétit",
      fontFamily: "'Playfair Display', serif",
      fontSize: "20px",
      fontStyle: "italic",
      fontWeight: "400",
      letterSpacing: "0",
    },
    {
      name: "The New York Times",
      fontFamily: "Georgia, serif",
      fontSize: "17px",
      fontStyle: "normal",
      fontWeight: "400",
      letterSpacing: "0",
    },
    {
      name: "VOGUE",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "22px",
      fontStyle: "normal",
      fontWeight: "700",
      letterSpacing: "0.3em",
    },
    {
      name: "O THE OPRAH MAGAZINE",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "10px",
      fontStyle: "normal",
      fontWeight: "500",
      letterSpacing: "0.15em",
    },
  ];
   
  const PressBar = () => {
    return (
      <section className="bg-white py-10 border-b border-gray-100">
        <p className="text-center text-xs font-bold tracking-widest uppercase text-gray-500 mb-8">
          "DOING THE JOB OF EIGHT TRADITIONAL COOKWARE PIECES"
        </p>
   
        <div className="max-w-3xl mx-auto flex items-center justify-around gap-6 px-8 flex-wrap">
          {PRESS_ITEMS.map((press) => (
            <span
              key={press.name}
              className="press-logo cursor-pointer"
              style={{
                fontFamily: press.fontFamily,
                fontSize: press.fontSize,
                fontStyle: press.fontStyle,
                fontWeight: press.fontWeight,
                letterSpacing: press.letterSpacing,
                color: "#222",
              }}
            >
              {press.name}
            </span>
          ))}
        </div>
      </section>
    );
  };
   
  export default PressBar;