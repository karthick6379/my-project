import React, { useState } from 'react'
import './Order.css'
import { useCart } from '../../context/CartContext'
import { useNavigate, useLocation } from 'react-router-dom'

const Order = ({ appliedOffer: propAppliedOffer, setAppliedOffer: propSetAppliedOffer, customSubtotal, selectedItems }) => {
  const { cartItems, getCartTotal, appliedOffer, applyOffer, clearOffer, getDiscountAmount } = useCart()
  const [offerCode, setOfferCode] = useState('')
  const [showOffersPopup, setShowOffersPopup] = useState(false)
  const [offerError, setOfferError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const isCartPage = location.pathname === '/cart'
 
  // Use custom subtotal if provided (for selected items), otherwise use full cart total
  const subtotal = customSubtotal !== undefined ? customSubtotal : getCartTotal()
  const activeOffer = appliedOffer || propAppliedOffer
  const discountAmount = activeOffer ? getDiscountAmount(subtotal) : 0
  const finalTotal = Math.max(0, subtotal - discountAmount)

  // Get only selected items for display
  const itemsToShow = selectedItems
    ? cartItems.filter(item => selectedItems[item.id])
    : cartItems

  // Available offers
  const availableOffers = [
    {
      id: 1,
      code: 'SAVE20',
      title: '20% Off Your Order',
      description: 'Get 20% off on orders above $100',
      discount: 20,
      minAmount: 100,
      type: 'percentage'
    },
    {
      id: 2,
      code: 'FLAT50',
      title: '$50 Flat Discount',
      description: 'Get $50 off on orders above $200',
      discount: 50,
      minAmount: 200,
      type: 'flat'
    },
    {
      id: 3,
      code: 'NEWUSER',
      title: '15% Off for New Users',
      description: 'Special discount for first-time buyers',
      discount: 15,
      minAmount: 50,
      type: 'percentage'
    },
    {
      id: 4,
      code: 'MEGA30',
      title: '30% Mega Sale',
      description: 'Limited time mega sale offer',
      discount: 30,
      minAmount: 150,
      type: 'percentage'
    }
  ]

  const applyOfferCode = () => {
    const offer = availableOffers.find(o => o.code.toLowerCase() === offerCode.toLowerCase())
   
    if (!offer) {
      setOfferError('Invalid offer code')
      return
    }
   
    if (subtotal < offer.minAmount) {
      setOfferError(`Minimum order amount should be $${offer.minAmount}`)
      return
    }

    applyOffer(offer, subtotal)
    if (propSetAppliedOffer) {
      // keep backward compatibility with prop-based usage on Cart
      const discount = offer.type === 'percentage' ? (subtotal * offer.discount) / 100 : offer.discount
      propSetAppliedOffer({ ...offer, discount })
    }
    setOfferError('')
    setOfferCode('')
  }

  const removeOffer = () => {
    clearOffer()
    if (propSetAppliedOffer) propSetAppliedOffer(null)
    setOfferError('')
  }

  const selectOffer = (offer) => {
    if (subtotal >= offer.minAmount) {
      applyOffer(offer, subtotal)
      if (propSetAppliedOffer) {
        const discount = offer.type === 'percentage' ? (subtotal * offer.discount) / 100 : offer.discount
        propSetAppliedOffer({ ...offer, discount })
      }
      setShowOffersPopup(false)
      setOfferError('')
    }
  }

  return (
    <>
      <div className="order-summary">
        <h2>Order Summary</h2>
       
        {/* Offer Code Section - visible only on cart page */}
        {isCartPage && (
          <div className="offer-section">
            <div className="offer-input-container">
              <input
                type="text"
                placeholder="Enter gift card or discount code"
                value={offerCode}
                onChange={(e) => setOfferCode(e.target.value)}
                className="offer-input"
              />
              <button
                onClick={applyOfferCode}
                className="apply-btn"
                disabled={!offerCode.trim()}
              >
                Apply
              </button>
            </div>
           
            {offerError && (
              <div className="offer-error">{offerError}</div>
            )}
           
            {activeOffer && (
              <div className="applied-offer">
                <div className="offer-details">
                  <span className="offer-title">{activeOffer.title || activeOffer.code}</span>
                  <span className="offer-discount">-${discountAmount.toFixed(2)}</span>
                </div>
                <button
                  onClick={removeOffer}
                  className="remove-offer-btn"
                >
                  Remove offer
                </button>
              </div>
            )}
           
            <button
              onClick={() => setShowOffersPopup(true)}
              className="see-offers-btn"
            >
              See all offers
            </button>
          </div>
        )}

        {/* Order Items */}
        <div className="order-items">
          <div className="items-header">
            <span>Items</span>
            <span>Quantity</span>
            <span>Price</span>
          </div>
         
          {itemsToShow.map(item => (
            <div key={item.id} className="order-item">
              <span className="item-names">{item.name}</span>
              <span className="item-quantity">{item.quantity}</span>
              <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Order Totals */}
        <div className="order-totals">
          <div className="total-line">
            <span>Sub-Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
         
          {activeOffer && (
            <div className="total-line discount-line">
              <span>Discount ({activeOffer.code})</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}
         
          <div className="total-line final-total">
            <span>Order total:</span>
            <span>${finalTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Buy Now Button (visible only on cart page) */}
        {isCartPage && (
          <button className="buy-now-btns" onClick={() => navigate('/checkout')}>
            Buy Now
          </button>
        )}
      </div>

      {/* Offers Popup - only on cart page */}
      {isCartPage && showOffersPopup && (
        <div className="offers-popup-overlay" onClick={() => setShowOffersPopup(false)}>
          <div className="offers-popup" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h3>Available Offers</h3>
              <button
                onClick={() => setShowOffersPopup(false)}
                className="close-popup-btn"
              >
                ×
              </button>
            </div>
           
            <div className="offers-list">
              {availableOffers.map(offer => (
                <div key={offer.id} className="offer-card">
                  <div className="offer-info">
                    <div className="offer-code">{offer.code}</div>
                    <div className="offer-title">{offer.title}</div>
                    <div className="offer-description">{offer.description}</div>
                    <div className="offer-min-amount">Min. order: ${offer.minAmount}</div>
                  </div>
                  <button
                    onClick={() => selectOffer(offer)}
                    className={`select-offer-btn ${subtotal < offer.minAmount ? 'disabled' : ''}`}
                    disabled={subtotal < offer.minAmount}
                  >
                    {subtotal < offer.minAmount ? 'Not Eligible' : 'Apply'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Order
