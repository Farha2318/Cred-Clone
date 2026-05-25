import { motion } from "framer-motion"

const features = [
  {
    title: "Credit Card Payments",
    desc: "Pay your credit card bills instantly with rewards.",
  },

  {
    title: "Rewards & Cashback",
    desc: "Earn cashback and premium rewards every time.",
  },

  {
    title: "Credit Score Tracking",
    desc: "Monitor your credit score with real-time updates.",
  },

  {
    title: "UPI Payments",
    desc: "Fast and secure UPI transactions anytime.",
  },

  {
    title: "CRED Coins",
    desc: "Collect CRED coins and unlock exclusive benefits.",
  },

  {
    title: "Secure Transactions",
    desc: "Advanced encryption and secure payment systems.",
  },
]

function Features() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="py-28 px-6 relative z-10"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl md:text-6xl font-bold text-center mb-20">
          everything you need.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl"
            >

              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {item.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.section>
  )
}

export default Features