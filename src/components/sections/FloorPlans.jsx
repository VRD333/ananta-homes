import groundFloorPlan from "../../assets/images/ground-floor-plan.jpg";
import firstFloorPlan from "../../assets/images/first-floor-plan.jpg";

function FloorPlans() {
  return (
    <section id="floor-plans" className="py-24 px-6 bg-[#F8F8F8] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A34D] font-semibold">
            Floor Plans
          </p>

          <h2
            className="mt-4 text-4xl md:text-5xl text-[#0B0B0B] font-semibold"
            style={{ fontFamily: "Cinzel" }}
          >
            Designed with purpose.
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Explore the thoughtfully planned spaces across the ground and first
            floors of the Betalbatim Residence.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-12">
          <div>
            <h3
              className="text-2xl text-[#0B0B0B] font-semibold"
              style={{ fontFamily: "Cinzel" }}
            >
              Ground Floor
            </h3>

            <div className="mt-6 overflow-hidden rounded-2xl">
              <img
                src={groundFloorPlan}
                alt="Ground floor plan of the Betalbatim Residence"
                className="w-full object-contain"
              />
            </div>
          </div>

          <div>
            <h3
              className="text-2xl text-[#0B0B0B] font-semibold"
              style={{ fontFamily: "Cinzel" }}
            >
              First Floor
            </h3>

            <div className="mt-6 overflow-hidden rounded-2xl">
              <img
                src={firstFloorPlan}
                alt="First floor plan of the Betalbatim Residence"
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FloorPlans;
