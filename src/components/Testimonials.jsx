function Testimonials() {
  return (
    <section className="py-32 px-6 relative z-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="text-gray-500 uppercase tracking-[5px] mb-4">
            Trusted by millions
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            loved by <br /> CRED members.
          </h2>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl text-center shadow-2xl">

            <h3 className="text-5xl font-bold mb-4">
              15M+
            </h3>

            <p className="text-gray-400 text-lg">
              Members
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl text-center shadow-2xl">

            <h3 className="text-5xl font-bold mb-4">
              4.8★
            </h3>

            <p className="text-gray-400 text-lg">
              App Store Rating
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl text-center shadow-2xl">

            <h3 className="text-5xl font-bold mb-4">
              ₹500Cr+
            </h3>

            <p className="text-gray-400 text-lg">
              Rewards Distributed
            </p>

          </div>

        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">

            <p className="text-gray-300 text-lg leading-relaxed">
              “CRED completely changed how I manage my credit card payments.
              The rewards and experience feel truly premium.”
            </p>

            <h4 className="mt-6 text-xl font-semibold">
              Aakash Sharma
            </h4>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">

            <p className="text-gray-300 text-lg leading-relaxed">
              “The interface is smooth, secure, and rewarding.
              One of the best fintech experiences I’ve used.”
            </p>

            <h4 className="mt-6 text-xl font-semibold">
              Priya Nair
            </h4>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Testimonials