import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaMapMarkerAlt, FaClock, FaPhone, FaWhatsapp } from 'react-icons/fa'

const Location = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-gradient mb-4">
            Visit Us Today! 📍
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Come experience the magic of Frostella Creamery in person
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-baby-pink to-peach rounded-3xl p-8 shadow-lg">
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-white p-4 rounded-xl">
                  <FaMapMarkerAlt className="text-3xl text-rose" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Address</h3>
                  <p className="text-gray-700">
                    Main Bazaar Road, Near City Park<br />
                    Pind Dadan Khan, District Jhelum<br />
                    Punjab, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-white p-4 rounded-xl">
                  <FaClock className="text-3xl text-rose" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Opening Hours</h3>
                  <p className="text-gray-700">
                    Monday - Thursday: 2:00 PM - 11:00 PM<br />
                    Friday - Sunday: 12:00 PM - 12:00 AM<br />
                    <span className="text-rose font-medium">Open all week!</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white p-4 rounded-xl">
                  <FaPhone className="text-3xl text-rose" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Contact</h3>
                  <p className="text-gray-700 mb-2">
                    Phone: +92 300 1234567<br />
                    Email: frostella@gmail.com
                  </p>
                  <motion.a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
                  >
                    <FaWhatsapp className="text-xl" />
                    <span>Order on WhatsApp</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-lg h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27068.84!2d73.7!3d32.5833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f1b5b5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sPind%20Dadan%20Khan!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Frostella Creamery Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Location
