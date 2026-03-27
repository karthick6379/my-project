import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import './ProductDetails.css'
import { assets } from '../../assets/assets'
import { useCart } from '../../context/CartContext'

const ProductDetails = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState('M')
  const [selectedColor, setSelectedColor] = useState('Blue')
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  // Get product data from navigation state
  const productData = location.state?.selectedProduct
  const thumbnails = location.state?.thumbnails || [assets.dummy1, assets.dummy2, assets.dummy3, assets.dummy4]

  // Default product data if no product is passed
  const defaultProduct = {
    name: "Premium Cotton T-Shirt",
    price: "$29.99",
    originalPrice: "$39.99",
    description: "Experience ultimate comfort with our premium cotton t-shirt. Made from 100% organic cotton, this versatile piece features a classic fit that's perfect for everyday wear. The soft fabric ensures breathability while maintaining its shape wash after wash.",
    image: assets.dummy1,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Black', 'White', 'Gray', 'Navy'],
    inStock: true,
    rating: 4.5,
    reviews: 127
  }

  const product = productData || defaultProduct

  useEffect(() => {
    if (productData) {
      // Find the index of the selected product image in thumbnails
      const imageIndex = thumbnails.findIndex(thumb => thumb === productData.image)
      if (imageIndex !== -1) {
        setSelectedImageIndex(imageIndex)
      }
    }
  }, [productData, thumbnails])

  // Parse price values (supports numbers and currency strings like "$29.99")
  const parsePriceToNumber = (value) => {
    if (typeof value === 'number') return value
    if (typeof value === 'string') {
      const parsed = parseFloat(value.replace(/[^0-9.]/g, ''))
      return Number.isNaN(parsed) ? null : parsed
    }
    return null
  }

  const currentPriceNumber = parsePriceToNumber(product.price)
  const originalPriceNumber = parsePriceToNumber(product.originalPrice)
  const discountPercent = (currentPriceNumber != null && originalPriceNumber != null && originalPriceNumber > 0 && currentPriceNumber < originalPriceNumber)
    ? Math.round(((originalPriceNumber - currentPriceNumber) / originalPriceNumber) * 100)
    : null

  const handleAddToCart = () => {
    // Add product to cart using context
    addToCart(product, selectedSize, selectedColor, quantity)
   
    console.log('Added to cart:', {
      product: product.name,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity
    })
   
    // Show success toast message
    toast.success(`${product.name} has been added to cart!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
   
    // Navigate to cart after a short delay
    // setTimeout(() => {
    //   navigate('/cart')
    // }, 1000)
  }

  const handleBuyNow = () => {
    // Add product to cart using context
    addToCart(product, selectedSize, selectedColor, quantity)
   
    console.log('Buy now:', {
      product: product.name,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity
    })
   
    // Show success toast message
    toast.success(`${product.name} added to cart! Redirecting to checkout...`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
   
    // Navigate to cart immediately for Buy Now
    setTimeout(() => {
      navigate('/checkout')
    }, 500)
  }

  const handleThumbnailClick = (index) => {
    setSelectedImageIndex(index)
  }

  // const handleBackToProducts = () => {
  //   navigate('/')
  // }

  return (
    <div className="product-details-container">
      {/* <div className="breadcrumb">
        <button onClick={handleBackToProducts} className="back-btn">
          ← Back to Products
        </button>
      </div> */}
     
      <div className="product-details">
        {/* Left side - Product Image */}
        <div className="product-image-section">
          <div className="main-image">
            <img src={productData ? productData.image : thumbnails[selectedImageIndex]} alt={product.name} />
          </div>
          <div className="image-thumbnails">
            {thumbnails.map((thumbnail, index) => (
              <img
                key={index}
                src={thumbnail}
                alt={`View ${index + 1}`}
                className={`thumbnail ${selectedImageIndex === index ? 'active' : ''}`}
                onClick={() => handleThumbnailClick(index)}
              />
            ))}
          </div>
        </div>

        {/* Right side - Product Information */}
        <div className="product-info-section">
          <div className="product-header">
            <h1 className="product-name">{product.name}</h1>
            <div className="product-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.floor(product.rating || 4.5) ? 'star filled' : 'star'}>
                    ★
                  </span>
                ))}
              </div>
              <span className="rating-text">({product.reviews || 127} reviews)</span>
            </div>
          </div>

          <div className="price-section">
            <span className="current-price">
              {typeof product.price === 'number' ? `$${product.price.toFixed(2)}` : product.price}
            </span>
            <span className="original-price">
              {product.originalPrice ?
                (typeof product.originalPrice === 'number' ? `$${product.originalPrice.toFixed(2)}` : product.originalPrice)
                : '$39.99'
              }
            </span>
            {discountPercent !== null && (
              <span className="discount">{discountPercent}% OFF</span>
            )}
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description || defaultProduct.description}</p>
          </div>

          <div className="product-options">
            {/* Size Selection */}
            <div className="option-group">
              <h4>Size</h4>
              <div className="size-options">
                {(product.sizes || defaultProduct.sizes).map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="option-group">
              <h4>Color: <span className="selected-color">{selectedColor}</span></h4>
              <div className="color-options">
                {(product.colors || defaultProduct.colors).map((color) => (
                  <button
                    key={color}
                    className={`color-btn ${selectedColor === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color.toLowerCase() }}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                  >
                    {selectedColor === color && <span className="checkmark">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="option-group">
              <h4>Quantity</h4>
              <div className="quantity-selector">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span className="quantity">{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={!(product.inStock !== false)}
            >
              <img src={assets.carticon} alt="Cart" />
              Add to Cart
            </button>
            <button
              className="buy-now-btn"
              onClick={handleBuyNow}
              disabled={!(product.inStock !== false)}
            >
              Buy Now
            </button>
          </div>

          <div className="additional-info">
            <div className="info-item">
              <strong>Free Shipping</strong> on orders over $50
            </div>
            <div className="info-item">
              <strong>Easy Returns</strong> within 30 days
            </div>
            <div className="info-item">
              <strong>Secure Payment</strong> guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails