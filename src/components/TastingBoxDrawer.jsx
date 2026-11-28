import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import useDialogFocus from '../utils/useDialogFocus'

export default function TastingBoxDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQty,
  onRemoveItem,
  onClearCart
}) {
  const [isOrdered, setIsOrdered] = useState(false)
  const checkoutTimerRef = useRef(null)
  const subtotal = cartItems.reduce((total, item) => total + Number(item.price) * (item.quantity || 1), 0)

  useEffect(() => {
    return () => {
      if (checkoutTimerRef.current) {
        window.clearTimeout(checkoutTimerRef.current)
      }
    }
  }, [])

  const closeDrawer = () => {
    if (checkoutTimerRef.current) {
      window.clearTimeout(checkoutTimerRef.current)
      checkoutTimerRef.current = null
    }
    setIsOrdered(false)
    onClose()
  }
  const dialogRef = useDialogFocus(isOpen, closeDrawer)

  const handleMockCheckout = () => {
    setIsOrdered(true)
    checkoutTimerRef.current = window.setTimeout(() => {
      checkoutTimerRef.current = null
      onClearCart?.()
      setIsOrdered(false)
      onClose()
    }, 2600)
  }

  if (!isOpen) return null

  return (
    <div className="overlay" onClick={closeDrawer}>
      <aside className="drawer-panel" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
        <div className="drawer-head">
          <div className="drawer-title-lockup">
            <ShoppingBag size={19} />
            <h2 id="drawer-title">Your tasting box</h2>
          </div>
          <button type="button" className="icon-button" onClick={closeDrawer} aria-label="Close tasting box"><X size={18} /></button>
        </div>

        <div className="drawer-items">
          {isOrdered ? (
            <div className="drawer-empty" role="status">
              <Check size={26} />
              <h3>Thanks for exploring Lumen.</h3>
              <p>This sample checkout is a preview and hasn’t placed an order.</p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="drawer-empty">
              <p>Your tasting box is empty for now.</p>
              <Link to="/menu" className="text-action" onClick={closeDrawer}>Take a look at the menu</Link>
            </div>
          ) : cartItems.map((item) => (
            <div className="drawer-item" key={item.id}>
              <img src={item.image} alt="" />
              <div>
                <h3>{item.name}</h3>
                <p>Rs. {Number(item.price).toFixed(2)}</p>
                <button className="remove-item" onClick={() => onRemoveItem(item.id)} aria-label={`Remove ${item.name}`}>
                  <Trash2 size={14} /> Remove
                </button>
              </div>
              <div className="quantity-controls" aria-label={`Quantity ${item.quantity || 1}`}>
                <button type="button" onClick={() => onUpdateQty(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}><Minus size={13} /></button>
                <span>{item.quantity || 1}</span>
                <button type="button" onClick={() => onUpdateQty(item.id, 1)} aria-label={`Increase ${item.name} quantity`}><Plus size={13} /></button>
              </div>
            </div>
          ))}
        </div>

        {cartItems.length > 0 && !isOrdered && (
          <div className="drawer-footer">
            <div className="drawer-total"><span>Subtotal</span><strong>Rs. {subtotal.toFixed(2)}</strong></div>
            <button className="button button-primary drawer-checkout" onClick={handleMockCheckout}>
              Continue (preview) <ArrowRight size={15} />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
