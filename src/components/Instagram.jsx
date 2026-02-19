import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaInstagram } from 'react-icons/fa'

const Instagram = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const instaPosts = [
    { emoji: '🍦', color: 'from-pink-400 to-rose-500' },
    { emoji: '🍓', color: 'from-red-400 to-pink-500' },
    { emoji: '🥭', color: 'from-yellow-400 to-orange-500' },
    { emoji: '🍫', color: 'from-amber-700 to-amber-900' },
    { emoji: '🍪', color: 'from-gray-600 to-gray-800' },
    { emoji: '🌰', color: 'from-green-400 to-emerald-500' }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-baby-pink via-peach to-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-gray-800 mb-4">
            Follow Us on Instagram 📸
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            Join our sweet community @frostellacreamery
          </p>
          <motion.a
            href="https://instagram.com/frostellacreamery"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-deep-purple to-deep-pink text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
          >
            <FaInstagram className="text-2xl" />
            <span>Follow @frostellacreamery</span>
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instaPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 5 }}
              className={`bg-gradient-to-br ${post.color} rounded-2xl aspect-square flex items-center justify-center cursor-pointer shadow-lg hover:shadow-2xl transition-all`}
            >
              <span className="text-6xl">{post.emoji}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Instagram
