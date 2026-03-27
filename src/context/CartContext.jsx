import React, { createContext, useContext, useState, useEffect, useMemo } from 'react'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [wishlistItems, setWishlistItems] = useState([])
  const [appliedOffer, setAppliedOffer] = useState(null)

  useEffect(() => {
    try {
      const storedOffer = localStorage.getItem('applied_offer')
      if (storedOffer) {
        setAppliedOffer(JSON.parse(storedOffer))
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    try {
      if (appliedOffer) {
        localStorage.setItem('applied_offer', JSON.stringify(appliedOffer))
      } else {
        localStorage.removeItem('applied_offer')
      }
    } catch {
      // ignore
    }
  }, [appliedOffer])

  // Add item to cart
  const addToCart = (product, selectedSize, selectedColor, quantity) => {
    const cartItem = {
      id: Date.now(), // Generate unique ID
      productId: product.id || Date.now(),
      name: product.name,
      price: typeof product.price === 'string' ? parseFloat(product.price.replace('$', '')) : product.price,
      originalPrice: typeof product.originalPrice === 'string' ? parseFloat(product.originalPrice?.replace('$', '') || product.price.replace('$', '')) : (product.originalPrice || product.price),
      size: selectedSize,
      color: selectedColor,
      image: product.image,
      quantity: quantity,
      discount: product.discount || Math.round(((product.originalPrice || product.price) - product.price) / (product.originalPrice || product.price) * 100) || 0,
      inStock: product.inStock !== false
    }

    setCartItems(prevItems => {
      // Check if item with same product, size, and color already exists
      const existingItemIndex = prevItems.findIndex(item =>
        item.productId === cartItem.productId &&
        item.size === cartItem.size &&
        item.color === cartItem.color
      )

      if (existingItemIndex > -1) {
        // Update quantity of existing item
        const updatedItems = [...prevItems]
        updatedItems[existingItemIndex].quantity += quantity
        return updatedItems
      } else {
        // Add new item
        return [...prevItems, cartItem]
      }
    })
  }

  // Remove item from cart
  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id))
  }

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id)
      return
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  // Add to wishlist (moves from cart if present)
  const addToWishlist = (item) => {
    const productId = item.productId || item.id
    const numericPrice = typeof item.price === 'string' ? parseFloat(item.price.replace('$', '')) : item.price
    const numericOriginalPrice = typeof item.originalPrice === 'string' ? parseFloat(item.originalPrice.replace('$', '')) : (item.originalPrice ?? numericPrice)
    const numericDiscount = typeof item.discount === 'number' ? item.discount : (
      numericOriginalPrice ? Math.round(((numericOriginalPrice - numericPrice) / numericOriginalPrice) * 100) : 0
    )

    const wishlistItem = {
      id: productId,
      name: item.name,
      price: numericPrice,
      originalPrice: numericOriginalPrice,
      discount: numericDiscount,
      size: item.size,
      color: item.color,
      inStock: item.inStock !== false,
      image: item.image
    }

    setWishlistItems(prev => {
      const exists = prev.find(wItem => wItem.id === wishlistItem.id && wItem.size === wishlistItem.size && wItem.color === wishlistItem.color)
      if (exists) return prev
      return [...prev, wishlistItem]
    })

    // If coming from cart, remove the specific cart line item by its cart id
    const cartEntry = cartItems.find(ci => ci.id === item.id)
    if (cartEntry) {
      removeFromCart(item.id)
    }
  }

  // Remove from wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id))
  }

  // Move item from wishlist to cart
  const moveToCart = (item) => {
    const numericPrice = typeof item.price === 'string' ? parseFloat(item.price.replace('$', '')) : item.price
    const numericOriginalPrice = typeof item.originalPrice === 'string' ? parseFloat(item.originalPrice.replace('$', '')) : (item.originalPrice ?? numericPrice)
    const computedDiscount = typeof item.discount === 'number' ? item.discount : (
      numericOriginalPrice ? Math.round(((numericOriginalPrice - numericPrice) / numericOriginalPrice) * 100) : 0
    )

    const cartItem = {
      id: Date.now(),
      productId: item.id,
      name: item.name,
      price: numericPrice,
      originalPrice: numericOriginalPrice,
      size: item.size || 'Default',
      color: item.color || 'Default',
      image: item.image,
      quantity: 1,
      discount: computedDiscount,
      inStock: item.inStock !== false
    }
   
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(cItem =>
        cItem.productId === cartItem.productId &&
        cItem.size === cartItem.size &&
        cItem.color === cartItem.color
      )
      if (existingItemIndex > -1) {
        const updated = [...prev]
        updated[existingItemIndex].quantity += 1
        return updated
      }
      return [...prev, cartItem]
    })

    // Remove only the exact variant from wishlist
    setWishlistItems(prev => prev.filter(wItem => !(wItem.id === item.id && (wItem.size || 'Default') === (item.size || 'Default') && (wItem.color || 'Default') === (item.color || 'Default'))))
  }

  // Calculate totals
  const getCartTotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  }

  const getDiscountAmount = (subtotal) => {
    if (!appliedOffer) return 0
    if (appliedOffer.type === 'percentage') {
      return (subtotal * appliedOffer.discountPercent) / 100
    }
    return appliedOffer.discountFlat || 0
  }

  const getFinalTotal = () => {
    const subtotal = getCartTotal()
    const discount = getDiscountAmount(subtotal)
    return Math.max(0, subtotal - discount)
  }

  const applyOffer = (offer, subtotal) => {
    if (!offer) return
    let discountAmount = 0
    if (offer.type === 'percentage') {
      discountAmount = (subtotal * offer.discount) / 100
      setAppliedOffer({ code: offer.code, title: offer.title, type: 'percentage', discountPercent: offer.discount, minAmount: offer.minAmount, discountAmount })
    } else {
      discountAmount = offer.discount
      setAppliedOffer({ code: offer.code, title: offer.title, type: 'flat', discountFlat: offer.discount, minAmount: offer.minAmount, discountAmount })
    }
  }

  const clearOffer = () => setAppliedOffer(null)

  const getCartItemsCount = () => {
    return cartItems.length
  }

  const getTotalQuantity = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0)
  }

  const value = useMemo(() => ({
    cartItems,
    wishlistItems,
    appliedOffer,
    setAppliedOffer,
    applyOffer,
    clearOffer,
    addToCart,
    removeFromCart,
    updateQuantity,
    addToWishlist,
    removeFromWishlist,
    moveToCart,
    getCartTotal,
    getFinalTotal,
    getDiscountAmount,
    getCartItemsCount,
    getTotalQuantity
  }), [cartItems, wishlistItems, appliedOffer])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext