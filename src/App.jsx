import Navbar from "./components/Navbar"
import Features from "./components/Features"
import About from "./components/About"
import Testimonials from "./components/Testimonials"
import Security from "./components/Security"
import Footer from "./components/Footer"

import { motion } from "framer-motion"

function App() {
  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">

      {/* Navbar */}
      <Navbar />

      {/* Animated Background Glow */}
      <motion.div
        animate={{
          y: [0, 30, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-700 rounded-full blur-[150px] opacity-30"
      ></motion.div>

      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-700 rounded-full blur-[150px] opacity-30"
      ></motion.div>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="h-screen flex flex-col justify-center items-center text-center px-4 relative z-10"
      >

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-6xl md:text-8xl font-bold leading-tight tracking-tight"
        >
          rewards for paying <br /> credit card bills.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 text-gray-400 text-lg md:text-xl max-w-2xl"
        >
          join the club that rewards you for paying your bills.
          get exclusive benefits, cashback rewards, and premium experiences.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-8 bg-white text-black px-10 py-5 rounded-full font-semibold hover:scale-105 hover:bg-gray-200 transition-all duration-300 shadow-2xl"
        >
          Download CRED
        </motion.button>

      </motion.section>

      {/* Other Sections */}
      <Features />

      <About />

      <Testimonials />

      <Security />

      <Footer />

    </div>
  )
}

export default App