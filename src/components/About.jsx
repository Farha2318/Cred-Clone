import { motion } from "framer-motion"

function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="py-32 px-6 relative z-10"
    >

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className="text-gray-500 uppercase tracking-[5px] mb-6">
            Members Only
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            not everyone <br /> gets CRED.
          </h2>

          <p className="mt-8 text-gray-400 text-lg leading-relaxed max-w-xl">
            CRED is an exclusive community for individuals
            who believe in financial discipline and premium
            experiences. Unlock rewards, cashback, and
            benefits crafted for the creditworthy.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="mt-10 bg-white text-black px-8 py-4 rounded-full font-semibold shadow-2xl"
          >
            Explore Benefits
          </motion.button>

        </motion.div>

        {/* Right Cards */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-[40px] shadow-2xl">

            <h3 className="text-3xl font-semibold mb-6">
              Trusted by millions.
            </h3>

            <div className="space-y-6">

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-black/40 p-6 rounded-2xl border border-white/10"
              >

                <h4 className="text-xl font-medium mb-2">
                  Secure Payments
                </h4>

                <p className="text-gray-400">
                  Advanced encryption keeps your transactions protected.
                </p>

              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-black/40 p-6 rounded-2xl border border-white/10"
              >

                <h4 className="text-xl font-medium mb-2">
                  Premium Rewards
                </h4>

                <p className="text-gray-400">
                  Unlock exclusive cashback and premium experiences.
                </p>

              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-black/40 p-6 rounded-2xl border border-white/10"
              >

                <h4 className="text-xl font-medium mb-2">
                  Real-time Insights
                </h4>

                <p className="text-gray-400">
                  Monitor spending and credit activity instantly.
                </p>

              </motion.div>

            </div>

          </div>

        </motion.div>

      </div>

    </motion.section>
  )
}

export default About