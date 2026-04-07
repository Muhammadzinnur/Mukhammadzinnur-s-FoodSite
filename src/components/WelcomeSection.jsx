const WelcomeSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-8 py-20 flex flex-col md:flex-row items-center gap-12">
      <div className="md:w-1/3">
        <h2 className="font-playfair text-4xl text-gray-900 leading-tight">
          Welcome to Our Place
        </h2>
      </div>

      <div className="md:w-2/3">
        <p
          className="text-gray-600 text-sm leading-relaxed"
          style={{ lineHeight: "1.9" }}
        >
          At Our Place, we believe in the power of home-cooking to bring people
          together. Our collections are modern heirlooms from the cultures and
          places that make up the fabric of the modern multi-ethnic kitchen. We
          design thoughtfully, source ethically, and produce sustainably because
          what we make is connected to one another and the earth we share.
        </p>
      </div>
    </section>
  );
};

export default WelcomeSection;
