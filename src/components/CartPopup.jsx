import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaPlus, FaMinus, FaTrash, FaWhatsapp } from 'react-icons/fa'

const CartPopup = ({ items, show, onClose, setCartItems }) => {
  const updateQuantity = (id, change) => {
    setCartItems(items.map(item => 
      item.id === id 
        ? { ...item, quantity: Math.max(0, item.quantity + change) }
        : item
    ).filter(item => item.quantity > 0))
  }

  const removeItem = (id) => {
    setCartItems(items.filter(item => item.id !== id))
  }

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handleWhatsAppOrder = () => {
    const message = `Hi! I'd like to order:\n${items.map(item => 
      `${item.quantity}x ${item.name} - Rs. ${item.price * item.quantity}`
    ).join('\n')}\n\nTotal: Rs. ${total}`
    
    window.open(`https://wa.me/923001234567?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed right-0 top-0 h-full w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-rose to-baby-pink text-white p-6 flex justify-between items-center">
              <h2 className="text-2xl font-heading font-bold">Your Cart 🛒</h2>
              <button onClick={onClose} className="text-2xl hover:scale-110 transition-transform">
                <FaTimes />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-6xl mb-4">🍦</p>
                  <p className="text-gray-600 text-lg">Your cart is empty</p>
                  <p className="text-gray-500">Add some delicious flavors!</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-gray-50 rounded-2xl p-4 flex items-center space-x-4"
                  >
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{item.name}</h3>
                      <p className="text-rose font-medium">Rs. {item.price}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="bg-white p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <FaMinus className="text-rose" />
                      </button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="bg-white p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <FaPlus className="text-rose" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:scale-110 transition-transform"
                    >
                      <FaTrash />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t p-6 space-y-4">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-rose">Rs. {total}</span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-green-500 text-white py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all"
                >
                  <FaWhatsapp className="text-2xl" />
                  <span>Order on WhatsApp</span>
                </motion.button>

                <p className="text-center text-gray-500 text-sm">
                  Free delivery on orders above Rs. 1000
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default CartPopup
