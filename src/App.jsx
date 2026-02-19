import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Flavors from './components/Flavors'
import SpecialOffers from './components/SpecialOffers'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Instagram from './components/Instagram'
import Footer from './components/Footer'
import CartPopup from './components/CartPopup'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [showCart, setShowCart] = useState(false)

  const addToCart = (item) => {
    const existingItem = cartItems.find(i => i.id === item.id)
    if (existingItem) {
      setCartItems(cartItems.map(i => 
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ))
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }])
    }
    setShowCart(true)
  }

  return (
    <div className="relative">
      <Navbar cartCount={cartItems.length} onCartClick={() => setShowCart(true)} />
      <Hero />
      <Flavors addToCart={addToCart} />
      <SpecialOffers />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <Location />
      <Instagram />
      <Footer />
      <CartPopup 
        items={cartItems} 
        show={showCart} 
        onClose={() => setShowCart(false)}
        setCartItems={setCartItems}
      />
    </div>
  )
}

export default App
