import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="bg-gradient-to-br from-baby-pink to-peach rounded-3xl h-[500px] flex items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-9xl"
                >
                  🏪
                </motion.div>
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl"
              >
                <p className="text-4xl font-bold text-rose">10+</p>
                <p className="text-gray-600">Years Serving</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-5xl font-heading font-bold text-gradient">
              Made with Love in Pind Dadan Khan
            </h2>
            
            <p className="text-gray-700 text-lg leading-relaxed">
              Frostella Creamery began as a dream in the heart of Pind Dadan Khan - to bring premium, handcrafted ice cream to our beloved community. What started in a small kitchen has grown into a local favorite, serving thousands of happy families.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed">
              We source our dairy from local farms in Punjab, ensuring the freshest milk and cream in every batch. Our recipes blend traditional Pakistani flavors with modern techniques, creating unique tastes you won't find anywhere else.
            </p>

            <div className="bg-gradient-to-r from-peach to-baby-pink rounded-2xl p-6 space-y-3">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🥛</span>
                <p className="text-gray-800 font-medium">Fresh dairy from local Punjab farms</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🌾</span>
                <p className="text-gray-800 font-medium">100% natural ingredients, no artificial colors</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">❤️</span>
                <p className="text-gray-800 font-medium">Made fresh daily with love and care</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">👨‍👩‍👧‍👦</span>
                <p className="text-gray-800 font-medium">Family-owned and community-focused</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-rose-dark to-deep-pink text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Visit Our Shop
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
