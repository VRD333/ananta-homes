import villas from "../../data/villas";
import showcaseVideo from "../../assets/videos/betalbatim-showcase.mp4";

function VillaShowcase() {
  return (
    <section id="villas" className="py-24 px-6 bg-[#0B0B0B] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        {villas.map((villa) => (
          <div key={villa.id}>
            {/* Section heading */}
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#C8A34D] font-semibold">
                Featured Residence
              </p>

              <h2
                className="mt-4 text-4xl md:text-5xl text-[#F8F8F8] font-semibold"
                style={{ fontFamily: "Cinzel" }}
              >
                {villa.name}
              </h2>

              <p className="mt-3 text-gray-400">{villa.location}</p>
            </div>

            {/* Villa content */}
            <div className="mt-12 grid lg:grid-cols-2 gap-16 items-center">
              {/* Villa image */}
              <div>
                <img
                  src={villa.image}
                  alt={`${villa.name} exterior`}
                  className="w-full rounded-2xl object-cover"
                />
              </div>

              {/* Villa details */}
              <div>
                {/* Property specifications */}
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <p className="text-3xl text-[#C8A34D] font-semibold">
                      {villa.bedrooms}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Master Bedrooms
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl text-[#C8A34D] font-semibold">
                      {villa.area}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">Built-up Area</p>
                  </div>

                  <div>
                    <p className="text-3xl text-[#C8A34D] font-semibold">
                      {villa.plotArea}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">Plot Area</p>
                  </div>
                </div>

                {/* Villa highlights */}
                <div className="mt-10">
                  <p className="text-sm uppercase tracking-[0.25em] text-[#C8A34D] font-semibold">
                    Highlights
                  </p>

                  <ul className="mt-5 space-y-3">
                    {villa.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-[#F8F8F8] border-b border-white/10 pb-3"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Showcase video */}
            <div className="mt-20">
              <p className="text-sm uppercase tracking-[0.25em] text-[#C8A34D] font-semibold">
                Experience the Residence
              </p>

              <h3
                className="mt-4 text-3xl md:text-4xl text-[#F8F8F8] font-semibold"
                style={{ fontFamily: "Cinzel" }}
              >
                Step inside the Betalbatim Residence.
              </h3>

              <div className="mt-8 overflow-hidden rounded-2xl">
                <video
                  src={showcaseVideo}
                  poster={villa.image}
                  controls
                  preload="metadata"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default VillaShowcase;
