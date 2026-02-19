import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaLeaf, FaShieldAlt, FaUsers, FaBolt } from 'react-icons/fa'

const WhyChooseUs = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const features = [
    {
      icon: <FaLeaf className="text-4xl" />,
      title: '100% Fresh Ingredients',
      description: 'We use only the finest, freshest ingredients sourced from trusted local suppliers',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: <FaShieldAlt className="text-4xl" />,
      title: 'Hygienic Preparation',
      description: 'Our kitchen follows strict hygiene standards to ensure your safety and satisfaction',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: 'Family Friendly',
      description: 'A welcoming environment perfect for families, kids, and friends to enjoy together',
      color: 'from-pink-400 to-rose-500'
    },
    {
      icon: <FaBolt className="text-4xl" />,
      title: 'Fast Service',
      description: 'Quick and efficient service without compromising on quality or taste',
      color: 'from-yellow-400 to-orange-500'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-gradient mb-4">
            Why Choose Frostella?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're committed to delivering the best ice cream experience in Pind Dadan Khan
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`bg-gradient-to-br ${feature.color} w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}
              >
                {feature.icon}
              </motion.div>
              
              <h3 className="text-xl font-heading font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
