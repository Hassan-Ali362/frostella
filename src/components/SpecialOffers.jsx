import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaStar, FaGift } from 'react-icons/fa'

const SpecialOffers = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="specials" className="py-20 bg-gradient-to-br from-baby-pink via-peach to-mint relative overflow-hidden">
      {/* Animated Sparkles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-300"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            delay: i * 0.1,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        >
          ✨
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-white/40 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/50"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-4"
              >
                <FaGift className="text-6xl text-rose" />
              </motion.div>
              
              <h2 className="text-5xl font-heading font-bold text-gray-800 mb-6">
                Weekend Special! 🎉
              </h2>
              
              <div className="bg-gradient-to-r from-rose to-rose-dark text-white rounded-2xl p-6 mb-6 shadow-xl">
                <p className="text-3xl font-bold mb-2">Buy 2 Scoops</p>
                <p className="text-5xl font-heading font-bold">Get 1 FREE!</p>
              </div>

              <p className="text-gray-700 text-lg mb-6">
                Every Friday, Saturday & Sunday - Share the happiness with family and friends!
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-rose-dark to-rose-dark/100 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Claim Offer Now
              </motion.button>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-xl">
                    <FaStar className="text-3xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Family Pack</h3>
                    <p className="text-gray-600">4 Scoops + 2 Toppings - Rs. 1200</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-pink-400 to-rose-500 p-4 rounded-xl">
                    <span className="text-3xl">🎂</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Birthday Special</h3>
                    <p className="text-gray-600">Ice Cream Cake - 20% OFF</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-4 rounded-xl">
                    <span className="text-3xl">🥤</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Shake & Scoop</h3>
                    <p className="text-gray-600">Milkshake + Scoop Combo - Rs. 450</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SpecialOffers
