function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/10 relative z-10">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Logo & Description */}
        <div>

          <h2 className="text-3xl font-bold mb-4">
            CRED
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Premium experiences for the creditworthy.
            Manage payments, rewards, and financial
            benefits in one place.
          </p>

        </div>

        {/* About */}
        <div>

          <h3 className="text-xl font-semibold mb-5">
            About
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>
              <a href="#" className="hover:text-white transition">
                Company
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-white transition">
                Careers
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-white transition">
                Press
              </a>
            </li>

          </ul>

        </div>

        {/* Legal */}
        <div>

          <h3 className="text-xl font-semibold mb-5">
            Legal
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-white transition">
                Terms & Conditions
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-white transition">
                Security
              </a>
            </li>

          </ul>

        </div>

        {/* Socials */}
        <div>

          <h3 className="text-xl font-semibold mb-5">
            Follow Us
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>
              <a href="#" className="hover:text-white transition">
                Instagram
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-white transition">
                Twitter
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-white transition">
                LinkedIn
              </a>
            </li>

          </ul>

        </div>

      </div>

      {/* Bottom Line */}
      <div className="mt-16 text-center text-gray-500 text-sm">
        © 2026 CRED Clone. Built with React & Tailwind CSS.
      </div>

    </footer>
  )
}

export default Footer