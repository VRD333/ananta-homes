import heroVilla from "../../assets/images/hero-villa.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 bg-cover bg-center scroll-mt-24"
      style={{
        backgroundImage: `url(${heroVilla})`,
      }}
    >
      <div className="absolute inset-0 bg-black/55"></div>

      <div className="relative z-10 max-w-2xl text-center lg:text-left">
        <h1
          className="text-4xl md:text-6xl font-semibold tracking-wide text-[#C8A34D]"
          style={{ fontFamily: "Cinzel" }}
        >
          Where Luxury Finds Home
        </h1>

        <p className="mt-8 text-lg md:text-xl text-gray-300">
          Discover thoughtfully crafted villas that combine timeless
          architecture, modern comfort, and unmatched elegance.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
          <a
            href="#villas"
            className="px-8 py-3 rounded-full bg-[#C8A34D] text-black font-semibold transition-colors duration-300 hover:bg-[#b8923f]"
          >
            Explore Villas
          </a>

          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-[#C8A34D] text-[#C8A34D] transition-colors duration-300 hover:bg-[#C8A34D] hover:text-black"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
