function OurApproach() {
  return (
    <section className="py-24 px-6 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A34D] font-semibold">
            Our Approach
          </p>

          <h2
            className="mt-4 text-4xl md:text-5xl text-[#F8F8F8] font-semibold"
            style={{ fontFamily: "Cinzel" }}
          >
            Thoughtful design. Refined living.
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            We believe exceptional homes come from thoughtful design, considered
            materials, and spaces created around the way people actually live.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-12">
          <div>
            <h3
              className="text-2xl text-[#F8F8F8] font-semibold"
              style={{ fontFamily: "Cinzel" }}
            >
              Design
            </h3>

            <p className="mt-4 leading-7 text-gray-300">
              Architecture that balances character, proportion, and everyday
              functionality.
            </p>
          </div>

          <div>
            <h3
              className="text-2xl text-[#F8F8F8] font-semibold"
              style={{ fontFamily: "Cinzel" }}
            >
              Craftsmanship
            </h3>

            <p className="mt-4 leading-7 text-gray-300">
              Attention to materials and details that help a home feel refined
              and enduring.
            </p>
          </div>

          <div>
            <h3
              className="text-2xl text-[#F8F8F8] font-semibold"
              style={{ fontFamily: "Cinzel" }}
            >
              Lifestyle
            </h3>

            <p className="mt-4 leading-7 text-gray-300">
              Spaces designed to make everyday living feel comfortable, private,
              and effortless.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurApproach;
