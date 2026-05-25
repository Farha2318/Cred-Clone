function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-6 bg-black/30 backdrop-blur-md z-50">

      <h1 className="text-2xl font-bold tracking-widest">
        CRED
      </h1>

      <div className="hidden md:flex gap-8 text-gray-300">

        <a href="#" className="hover:text-white transition">
          credit score
        </a>

        <a href="#" className="hover:text-white transition">
          payments
        </a>

        <a href="#" className="hover:text-white transition">
          rewards
        </a>

      </div>

    </nav>
  )
}

export default Navbar