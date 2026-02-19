import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa'
import { GiIceCreamCone } from 'react-icons/gi'

const Navbar = ({ cartCount, onCartClick }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Flavors', href: '#flavors' },
    { name: 'Specials', href: '#specials' },
    { name: 'About', href: '#about' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <GiIceCreamCone className="text-4xl text-rose" />
            <div>
              <h1 className="text-2xl font-heading font-bold text-rose">Frostella</h1>
              <p className="text-xs text-gray-600 -mt-1">Scoop the Happiness</p>
            </div>
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-rose transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA & Cart */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block bg-pink-700 text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Order Now
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onCartClick}
              className="relative p-2"
            >
              <FaShoppingCart className="text-2xl text-rose" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden text-2xl text-rose"
            >
              {mobileMenu ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenu(false)}
                className="block text-gray-700 hover:text-rose transition-colors py-2"
              >
                {link.name}
              </a>
            ))}
            <button className="w-full bg-gradient-to-r from-rose-dark to-deep-pink text-white px-6 py-2.5 rounded-full font-bold">
              Order Now
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
