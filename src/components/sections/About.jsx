import aboutVilla from "../../assets/images/about-villa.jpg";
function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#F8F8F8] scroll-mt-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A34D] font-semibold">
            About Ananta Homes
          </p>

          <h2
            className="mt-4 text-4xl md:text-5xl font-semibold text-[#0B0B0B]"
            style={{ fontFamily: "Cinzel" }}
          >
            Timeless homes designed for modern living.
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            At Ananta Homes, we believe a home is more than a place to live—it's
            a reflection of your lifestyle. Every residence is thoughtfully
            designed with refined architecture, premium materials, and lasting
            craftsmanship to create spaces that feel elegant today and for years
            to come.
          </p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src={aboutVilla}
            alt="Luxury villa by Ananta Homes"
            className="w-full max-w-xl rounded-2xl object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
