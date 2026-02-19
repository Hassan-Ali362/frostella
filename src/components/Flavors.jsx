import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaShoppingCart, FaHeart } from 'react-icons/fa'

const Flavors = ({ addToCart }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const flavors = [
    {
      id: 1,
      name: 'Chocolate Volcano',
      description: 'Rich dark chocolate with molten fudge swirls',
      price: 350,
      emoji: '🍫',
      gradient: 'from-amber-900 to-amber-700'
    },
    {
      id: 2,
      name: 'Strawberry Bliss',
      description: 'Fresh strawberries blended into creamy perfection',
      price: 320,
      emoji: '🍓',
      gradient: 'from-pink-400 to-rose-500'
    },
    {
      id: 3,
      name: 'Mango Royale',
      description: 'Premium Pakistani mangoes in every bite',
      price: 380,
      emoji: '🥭',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      id: 4,
      name: 'Vanilla Dream',
      description: 'Classic Madagascar vanilla bean elegance',
      price: 300,
      emoji: '🤍',
      gradient: 'from-amber-100 to-amber-200'
    },
    {
      id: 5,
      name: 'Cookies & Cream',
      description: 'Crushed Oreos mixed with vanilla ice cream',
      price: 340,
      emoji: '🍪',
      gradient: 'from-gray-700 to-gray-900'
    },
    {
      id: 6,
      name: 'Pind Special Kulfa',
      description: 'Traditional kulfa with pistachios and cardamom',
      price: 400,
      emoji: '🌰',
      gradient: 'from-green-300 to-green-500'
    }
  ]

  return (
    <section id="flavors" className="py-20 bg-gradient-to-b from-cream to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-gradient mb-4">
            Our Signature Flavors
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Handcrafted with love using the finest ingredients from local farms
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {flavors.map((flavor, index) => (
            <motion.div
              key={flavor.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className={`bg-gradient-to-br ${flavor.gradient} rounded-2xl h-48 flex items-center justify-center mb-6 relative overflow-hidden`}>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl"
                >
                  {flavor.emoji}
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full"
                >
                  <FaHeart className="text-rose text-xl" />
                </motion.button>
              </div>

              <h3 className="text-2xl font-heading font-bold text-gray-800 mb-2">
                {flavor.name}
              </h3>
              <p className="text-gray-600 mb-4">{flavor.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-rose">
                  Rs. {flavor.price}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addToCart(flavor)}
                  className="bg-gradient-to-r from-rose-dark to-rose-dark/100 text-white px-6 py-2.5 rounded-full font-bold flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all"
                >
                  <FaShoppingCart />
                  <span>Add</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Flavors
