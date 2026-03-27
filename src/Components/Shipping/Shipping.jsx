import React, { useEffect } from 'react'
import './Shipping.css'
import { useLocation, useNavigate } from 'react-router-dom'
import Order from '../Order/Order'
import { useCart } from '../../context/CartContext'

const Shipping = () => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { cartItems } = useCart()

  useEffect(() => {
    if (!state || !state.contact || !state.shipping) {
      navigate('/checkout', { replace: true })
    }
  }, [state, navigate])

  if (!state || !state.contact || !state.shipping) {
    return null
  }

  const { contact, shipping } = state

  const handleContinueToConfirm = () => {
    const orderId = `RKR${Math.floor(100000000 + Math.random() * 900000000)}`
    const items = (cartItems || []).map(item => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }))
    navigate('/order-confirmation', { state: { contact, shipping, orderId, items } })
  }

  return (
    <div className="shipping-page">
      <div className="shipping-container">
        <div className="shipping-left">
          <div className="breadcrumbs">
            <span className="crumb" onClick={() => navigate('/cart')}>Cart</span>
            <span className="sep">›</span>
            <span className="crumb" onClick={() => navigate('/checkout')}>Information</span>
            <span className="sep">›</span>
            <span className="crumb active">Shipping</span>
            <span className="sep">›</span>
            <span className="crumb">Payment</span>
          </div>

          <div className="summary-card">
            <h3>Contact</h3>
            <div className="row">
              <span className="label">Email</span>
              <span className="value">{contact.email || '-'}</span>
            </div>
            <div className="row">
              <span className="label">Subscribed</span>
              <span className="value">{contact.subscribe ? 'Yes' : 'No'}</span>
            </div>
          </div>

          <div className="summary-card">
            <h3>Shipping address</h3>
            <div className="row"><span className="label">Country</span><span className="value">{shipping.country || '-'}</span></div>
            <div className="row"><span className="label">Name</span><span className="value">{`${shipping.firstName || ''} ${shipping.lastName || ''}`.trim() || '-'}</span></div>
            <div className="row"><span className="label">Address</span><span className="value">{shipping.address || '-'}</span></div>
            <div className="row"><span className="label">City</span><span className="value">{shipping.city || '-'}</span></div>
            <div className="row"><span className="label">Province</span><span className="value">{shipping.province || '-'}</span></div>
            <div className="row"><span className="label">Postal code</span><span className="value">{shipping.postalCode || '-'}</span></div>
            <div className="row"><span className="label">Phone</span><span className="value">{shipping.phone || '-'}</span></div>
          </div>

          <div className="form-actions">
            <button type="button" className="linklike" onClick={() => navigate('/checkout')}>Return to information</button>
            <button type="button" className="continue-btn" onClick={handleContinueToConfirm}>Continue</button>
          </div>
        </div>

        <div className="shipping-right">
          <Order />
        </div>
      </div>
    </div>
  )
}

export default Shipping