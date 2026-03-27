import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './NewArrivals.css'
import { assets } from '../../assets/assets'

const NewArrivals = () => {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
 
  const products = [
    {
      id: 1,
      name: "Man in Green Zip Up Jacket",
      price: 85.00,
      originalPrice: 99.00,
      image: assets.new1,
      category: "Men",
      brand: "H&M",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Green", "Black", "Navy", "Gray"],
      isNew: false,
      inStock: true,
      rating: 4.3,
      reviews: 95,
      description: "Stylish zip-up jacket perfect for casual outings. Made from high-quality materials with a comfortable fit and modern design."
    },
    {
      id: 2,
      name: "Mens Otis Sport Polo",
      price: 19.00,
      originalPrice: 29.00,
      image: assets.new2,
      category: "Men",
      brand: "Nike",
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["White", "Blue", "Black", "Red"],
      isNew: true,
      inStock: true,
      rating: 4.7,
      reviews: 143,
      description: "Premium sport polo shirt designed for active lifestyle. Features moisture-wicking technology and comfortable athletic fit."
    },
    {
      id: 3,
      name: "Woman Brown Outher",
      price: 29.00,
      originalPrice: 39.00,
      image: assets.new3,
      category: "Women",
      brand: "Zara",
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Brown", "Black", "Beige", "Tan"],
      isNew: false,
      inStock: true,
      rating: 4.4,
      reviews: 78,
      description: "Elegant women's outer wear perfect for any season. Combines style and comfort with premium fabric and sophisticated design."
    },
    {
      id: 4,
      name: "Leather Sneakers",
      price: 49.40,
      originalPrice: 69.00,
      image: assets.new4,
      category: "Shoes",
      brand: "Adidas",
      sizes: ["7", "8", "9", "10", "11", "12"],
      colors: ["White", "Black", "Brown", "Navy"],
      isNew: false,
      inStock: true,
      rating: 4.6,
      reviews: 187,
      description: "Premium leather sneakers with superior comfort and durability. Perfect for daily wear with classic design and modern comfort technology."
    }
  ]

  const handleProductClick = (product) => {
    // Navigate to product details page with the product data
    navigate('/product-details', {
      state: {
        selectedProduct: product,
        thumbnails: [assets.dummy1, assets.dummy2, assets.dummy3, assets.dummy4]
      }
    })
  }

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === products.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? products.length - 1 : prevIndex - 1
    )
  }

  return (
    <div className="new-arrivals">
      <div className="new-arrivals-header">
        <h2>New Arrivals</h2>
      </div>
     
      <div className="products-container">
        <button className="nav-arrow nav-arrow-left" onClick={prevSlide}>
          &#8249;
        </button>
       
        <div className="products-wrapper">
          <div
            className="products-track"
            style={{ transform: `translateX(-${currentIndex * 25}%)` }}
          >
            {products.map((product) => (
              <div key={product.id} className="product-card" onClick={() => handleProductClick(product)}>
                <div className="product-image-container">
                  {product.isNew && <span className="new-badge">NEW</span>}
                  <img src={product.image} alt={product.name} className="product-image" />
                  {/* <div className="product-actions">
                    <button className="action-btn wishlist-btn">♡</button>
                    <button className="action-btn cart-btn">🛒</button>
                  </div> */}
                </div>
                <div className="product-info">
                  <h4 className="product-names">{product.name}</h4>
                  <div className="product-pricings">
                    {product.originalPrice && (
                      <span className="original-prices">${product.originalPrice.toFixed(2)}</span>
                    )}
                    <span className="current-prices">${product.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
       
        <button className="nav-arrow nav-arrow-right" onClick={nextSlide}>
          &#8250;
        </button>
      </div>
    </div>
  )
}

export default NewArrivals