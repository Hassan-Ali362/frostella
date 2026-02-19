import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaStar } from 'react-icons/fa'

const Testimonials = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const testimonials = [
    {
      name: 'Ahmed Raza',
      review: 'The best ice cream in Pind Dadan Khan! The Mango Royale is absolutely divine. Fresh, creamy, and bursting with authentic mango flavor. My family loves it!',
      rating: 5,
      avatar: '👨'
    },
    {
      name: 'Fatima Noor',
      review: 'Frostella has become our weekend tradition. The quality is exceptional and the staff is so friendly. The Pind Special Kulfa reminds me of my childhood!',
      rating: 5,
      avatar: '👩'
    },
    {
      name: 'Bilal Khan',
      review: 'Amazing taste and great prices! The Chocolate Volcano is my favorite. Clean environment and quick service. Highly recommend to everyone in the area!',
      rating: 5,
      avatar: '👨‍💼'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-baby-pink via-peach to-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-gray-800 mb-4">
            What Our Customers Say ❤️
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Join thousands of happy customers who trust Frostella for their sweet moments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/60 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-rose to-baby-pink rounded-full flex items-center justify-center text-3xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{testimonial.name}</h3>
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.review}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
