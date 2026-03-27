import React, { useState } from 'react'
import './Cart.css'
import { assets } from '../../assets/assets'
import Order from '../Order/Order'
import Wishlist from '../Wishlist/Wishlist'
import { useCart } from '../../context/CartContext'

const Cart = () => {
  // Use cart context for dynamic data
  const {
    cartItems,
    wishlistItems,
    updateQuantity,
    removeFromCart,
    addToWishlist,
    removeFromWishlist,
    moveToCart,
    // appliedOffer: ctxAppliedOffer,
  } = useCart()

  const [isWishlistOpen, setIsWishlistOpen] = useState(false)
  const [appliedOffer, setAppliedOffer] = useState(null)
  const [selectedItems, setSelectedItems] = useState(() => {
    // Initially all items are selected
    return cartItems.reduce((acc, item) => {
      acc[item.id] = true
      return acc
    }, {})
  })

  // Update selected items when cart items change
  React.useEffect(() => {
    setSelectedItems(prev => {
      const newSelected = { ...prev }
      // Add any new items as selected
      cartItems.forEach(item => {
        if (!(item.id in newSelected)) {
          newSelected[item.id] = true
        }
      })
      // Remove items that are no longer in cart
      Object.keys(newSelected).forEach(id => {
        if (!cartItems.find(item => item.id === parseInt(id))) {
          delete newSelected[id]
        }
      })
      return newSelected
    })
  }, [cartItems])

  // Handle checkbox toggle
  const handleItemToggle = (itemId) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }))
  }

  // Calculate totals only for selected items
  const getSelectedItemsTotal = () => {
    return cartItems
      .filter(item => selectedItems[item.id])
      .reduce((sum, item) => sum + (item.price * item.quantity), 0)
  }

  const subtotal = getSelectedItemsTotal()

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Left Side - Cart Items */}
        <div className="cart-section">
          <div className="cart-header">
            <div className="cart-title">
              <div className="cart-icons">
                <img src={assets.carticon} alt="Cart" />
              </div>
              <h2>My Cart ({cartItems.length})</h2>
            </div>
            <div className="cart-total-header">
              <span>Cart Total : ${(subtotal).toFixed(2)}</span>
            </div>
          </div>

          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedItems[item.id] || false}
                    onChange={() => handleItemToggle(item.id)}
                  />
                </div>
               
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="item-details">
                  <h3>{item.name}</h3>
                  <div className="item-specs">
                    <span>Size: {item.size}, Color: {item.color}</span>
                  </div>
                 
                  <div className="item-pricess">
                    {item.discount && (
                      <span className="discount-badge">{item.discount}%</span>
                    )}
                    <span className="original-price">${item.originalPrice.toFixed(2)}</span>
                    <span className="current-price">${item.price.toFixed(2)}</span>
                  </div>

                  <div className="item-actions">
                    <button
                      className="wishlist-btn"
                      onClick={() => addToWishlist(item)}
                    >
                                            <div className="wishlist-icon">
                        {wishlistItems.some(wishlistItem => wishlistItem.id === (item.productId || item.id)) ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                                    fill="#ef4444"
                                    stroke="#ef4444"
                                    strokeWidth="1"/>
                          </svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    fill="none"/>
                          </svg>
                        )}
                      </div>
   
                      <span className="wishlist-text">Add to wishlist</span>
                    </button>
                  </div>
                </div>

                <div className="quantity-controls">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="qty-btns minus"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="qty-btns plus"
                  >
                    +
                  </button>
                </div>

                <div className="item-delete">
                  <button
                    className="delete-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <img src={assets.deleteicons} alt="Delete" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {cartItems.length === 0 && (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          )}

          <div className="cart-footer">
            <button
              className="view-wishlist-btn"
              onClick={() => setIsWishlistOpen(true)}
            >
              View WishList
            </button>
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="order-section">
          <Order
            appliedOffer={appliedOffer}
            setAppliedOffer={setAppliedOffer}
            customSubtotal={subtotal}
            selectedItems={selectedItems}
          />
        </div>
      </div>

      {/* Wishlist Modal */}
      <Wishlist
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={removeFromWishlist}
        onMoveToCart={moveToCart}
      />
    </div>
  )
}

export default Cart