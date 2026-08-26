function Footer() {
  return (
    <footer className="px-6 py-10 bg-[#0B0B0B] border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p
            className="text-xl text-[#C8A34D]"
            style={{ fontFamily: "Cinzel" }}
          >
            ANANTA
          </p>

          <p className="mt-1 text-sm text-gray-400">
            Thoughtfully designed homes.
          </p>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 Ananta Homes. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
