function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#F8F8F8] scroll-mt-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A34D] font-semibold">
            Get In Touch
          </p>

          <h2
            className="mt-4 text-4xl md:text-5xl text-[#0B0B0B] font-semibold"
            style={{ fontFamily: "Cinzel" }}
          >
            Find your place at Ananta Homes.
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-xl">
            Interested in the Betalbatim Residence? Get in touch with us to
            learn more about the property and arrange a conversation.
          </p>
        </div>

        <div className="lg:border-l lg:border-gray-300 lg:pl-16">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#C8A34D] font-semibold">
              Phone
            </p>

            <a
              href="tel:+917777777777"
              className="mt-2 block text-xl text-[#0B0B0B] hover:text-[#C8A34D] transition-colors"
            >
              +91 7777777777
            </a>
          </div>

          <div className="mt-8">
            <p className="text-sm uppercase tracking-[0.2em] text-[#C8A34D] font-semibold">
              WhatsApp
            </p>

            <a
              href="https://wa.me/917777777777"
              className="mt-2 block text-xl text-[#0B0B0B] hover:text-[#C8A34D] transition-colors"
            >
              +91 7777777777
            </a>
          </div>

          <div className="mt-8">
            <p className="text-sm uppercase tracking-[0.2em] text-[#C8A34D] font-semibold">
              Location
            </p>

            <p className="mt-2 text-xl text-[#0B0B0B]">Betalbatim, Goa</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
