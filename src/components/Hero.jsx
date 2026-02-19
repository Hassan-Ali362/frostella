import React from 'react'
import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'

const Hero = () => {
  const floatingShapes = [
    { size: 60, color: 'bg-peach', delay: 0, x: '10%', y: '20%' },
    { size: 80, color: 'bg-mint', delay: 0.5, x: '80%', y: '15%' },
    { size: 50, color: 'bg-baby-pink', delay: 1, x: '15%', y: '70%' },
    { size: 70, color: 'bg-cream', delay: 1.5, x: '85%', y: '75%' },
    { size: 40, color: 'bg-peach', delay: 2, x: '50%', y: '10%' },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-baby-pink via-peach to-cream">
      {/* Animated Background Shapes */}
      {floatingShapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute ${shape.color} rounded-full opacity-50 blur`}
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block"
            >
              <span className="bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full text-rose font-medium text-sm">
                🍦 Premium Ice Cream in Pind Dadan Khan
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-7xl font-heading font-bold leading-tight"
            >
              <span className="text-pink-700 bg-clip-text">Handcrafted</span>
              <br />
              <span className="text-gray-800">Happiness in</span>
              <br />
              <span className="text-pink-700">Every Scoop</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-gray-700 leading-relaxed"
            >
              Experience the finest ice cream made with premium ingredients, fresh dairy from local farms, and crafted with love in the heart of Pind Dadan Khan. Every scoop tells a story of tradition and taste.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-pink-700 text-white px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center space-x-2"
              >
                <span>Explore Flavors</span>
                <FaArrowRight />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-800 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Order Now
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex gap-8 pt-8"
            >
              <div>
                <h3 className="text-3xl font-bold text-rose">50+</h3>
                <p className="text-gray-600">Flavors</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-rose">10K+</h3>
                <p className="text-gray-600">Happy Customers</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-rose">100%</h3>
                <p className="text-gray-600">Fresh</p>
              </div>
            </motion.div>
          </motion.div>

         {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <div className="w-full h-[600px] bg-gradient-to-br from-rose-dark/30 to-deep-pink/30 rounded-[3rem] flex items-center justify-center backdrop-blur-sm shadow-2xl border-4 border-white/50">
                <div className="text-center relative">
                  {/* Main Ice Cream Stack */}
                  <motion.div 
                    className="relative"
                    animate={{ rotate: [0, 2, -2, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <div className="text-[180px] leading-none">🍦</div>
                  </motion.div>
                  
                  {/* Decorative Elements */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-8 -left-8 text-6xl"
                  >
                    🍓
                  </motion.div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                    className="absolute -top-8 -right-8 text-6xl"
                  >
                    🍫
                  </motion.div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, delay: 1, repeat: Infinity }}
                    className="absolute -bottom-4 left-0 text-5xl"
                  >
                    🥭
                  </motion.div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, delay: 1.5, repeat: Infinity }}
                    className="absolute -bottom-4 right-0 text-5xl"
                  >
                    🍪
                  </motion.div>
                  
                  <p className="text-3xl font-heading font-bold bg-gradient-to-r from-rose-dark to-deep-pink bg-clip-text text-transparent mt-4">Premium Quality</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Decorations Around */}
            <motion.div
              animate={{ rotate: 360, y: [0, -20, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-10 right-10 text-7xl drop-shadow-lg"
            >
              🍨
            </motion.div>
            <motion.div
              animate={{ rotate: -360, y: [0, 20, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute bottom-20 left-10 text-6xl drop-shadow-lg"
            >
              🧁
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 -right-10 text-5xl drop-shadow-lg"
            >
              🍒
            </motion.div>
            <motion.div
              animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/3 -left-10 text-5xl drop-shadow-lg"
            >
              🌰
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-rose rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-rose rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero