function Security() {
  return (
    <section className="py-32 px-6 relative z-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="text-gray-500 uppercase tracking-[5px] mb-4">
            Security First
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            your money. <br /> your data. protected.
          </h2>

        </div>

        {/* Security Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300">

            <h3 className="text-3xl font-semibold mb-6">
              Bank-Level Encryption
            </h3>

            <p className="text-gray-400 leading-relaxed">
              All transactions are protected with advanced
              encryption and multi-layer security systems.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300">

            <h3 className="text-3xl font-semibold mb-6">
              Secure Payments
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Experience safe and seamless credit card
              payments with trusted payment gateways.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300">

            <h3 className="text-3xl font-semibold mb-6">
              Data Privacy
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Your personal and financial information
              always stays private and protected.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Security