function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="text-3xl font-semibold tracking-widest text-[#C8A34D]"
          style={{ fontFamily: "Cinzel" }}
        >
          ANANTA
        </a>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-white">
          <li>
            <a
              href="#home"
              className="transition-colors duration-300 hover:text-[#C8A34D]"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#villas"
              className="transition-colors duration-300 hover:text-[#C8A34D]"
            >
              Villas
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="transition-colors duration-300 hover:text-[#C8A34D]"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#gallery"
              className="transition-colors duration-300 hover:text-[#C8A34D]"
            >
              Gallery
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="transition-colors duration-300 hover:text-[#C8A34D]"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden md:block px-5 py-2 rounded-full bg-[#C8A34D] text-black font-semibold transition-colors duration-300 hover:opacity-90"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
