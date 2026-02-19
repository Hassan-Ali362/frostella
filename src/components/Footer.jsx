import React from 'react'
import { motion } from 'framer-motion'
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { GiIceCreamCone } from 'react-icons/gi'

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Flavors', href: '#flavors' },
    { name: 'Specials', href: '#specials' },
    { name: 'About Us', href: '#about' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' }
  ]

  const socialLinks = [
    { icon: <FaFacebook />, href: '#', color: 'hover:text-blue-500' },
    { icon: <FaInstagram />, href: '#', color: 'hover:text-pink-500' },
    { icon: <FaTwitter />, href: '#', color: 'hover:text-blue-400' },
    { icon: <FaTiktok />, href: '#', color: 'hover:text-gray-800' },
    { icon: <FaWhatsapp />, href: '#', color: 'hover:text-green-500' }
  ]

  return (
    <footer id="contact" className="bg-gradient-to-br from-rose-dark to-rose text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <GiIceCreamCone className="text-4xl" />
              <div>
                <h3 className="text-2xl font-heading font-bold">Frostella</h3>
                <p className="text-sm text-white/80">Scoop the Happiness</p>
              </div>
            </div>
            <p className="text-white/80">
              Premium handcrafted ice cream made with love in Pind Dadan Khan, Pakistan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-white/80">
              <li>Main Bazaar Road</li>
              <li>Pind Dadan Khan, Jhelum</li>
              <li>Punjab, Pakistan</li>
              <li className="pt-2">+92 300 1234567</li>
              <li>frostella@gmail.com</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Stay Updated</h4>
            <p className="text-white/80 mb-4">
              Subscribe for special offers and new flavors!
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-full text-gray-800 focus:outline-none"
              />
              <button className="bg-gradient-to-r from-rose-dark to-deep-pink text-white px-6 py-2 rounded-r-full font-bold hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/80 text-sm">
              © 2024 Frostella Creamery. All rights reserved. | Designed with ❤️ in Pakistan
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-2xl text-white/80 ${social.color} transition-colors`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
