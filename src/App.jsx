import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ReservationModal from './components/ReservationModal'
import TastingBoxDrawer from './components/TastingBoxDrawer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])

  // Cart operations
  const handleAddToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const handleUpdateCartQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = (item.quantity || 1) + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter(Boolean)
    )
  }

  const handleRemoveCartItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearCart = () => {
    setCartItems([])
  }

  const totalCartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)

  return (
    <BrowserRouter>
      <div className="app-shell">
        <ScrollToTop />

        {/* Shared navigation */}
        <Navbar
          onOpenReservation={() => setIsReservationOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          cartCount={totalCartCount}
        />

        {/* Main Routed View */}
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  onOpenReservation={() => setIsReservationOpen(true)}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/menu"
              element={
                <Menu
                  onAddToCart={handleAddToCart}
                  onOpenReservation={() => setIsReservationOpen(true)}
                />
              }
            />
            <Route
              path="/about"
              element={
                <About onOpenReservation={() => setIsReservationOpen(true)} />
              }
            />
            <Route path="/gallery" element={<Gallery />} />
            <Route
              path="/contact"
              element={
                <Contact onOpenReservation={() => setIsReservationOpen(true)} />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Shared footer */}
        <Footer />

        {/* Modals & Slide-over Drawers */}
        <ReservationModal
          isOpen={isReservationOpen}
          onClose={() => setIsReservationOpen(false)}
        />

        <TastingBoxDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQty={handleUpdateCartQty}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
        />
      </div>
    </BrowserRouter>
  )
}
