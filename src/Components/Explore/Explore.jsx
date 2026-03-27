import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Explore.css'
import { assets } from '../../assets/assets'

const Explore = () => {
  const navigate = useNavigate()

  const handleExploreMoreClick = () => {
    navigate('/explore-all')
  }

  const collections = [
    {
      id: 1,
      name: "Premium Cotton Jacket",
      price: 85.00,
      originalPrice: 99.00,
      image: assets.explore1,
      category: "Men",
      brand: "H&M",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blue", "Black", "White", "Gray"],
      isNew: false,
      inStock: true,
      rating: 4.5,
      reviews: 89,
      description: "Premium quality cotton jacket perfect for casual and semi-formal occasions. Features a comfortable fit and durable construction."
    },
    {
      id: 2,
      name: "Designer Hand Bag",
      price: 129.00,
      originalPrice: 159.00,
      image: assets.explore2,
      category: "Women",
      brand: "Vinca",
      sizes: ["One Size"],
      colors: ["Brown", "Black", "Tan"],
      isNew: true,
      inStock: true,
      rating: 4.8,
      reviews: 156,
      description: "Elegant designer handbag crafted from premium leather. Spacious interior with multiple compartments for organization."
    },
    {
      id: 3,
      name: "Casual Wear Set",
      price: 45.00,
      originalPrice: 65.00,
      image: assets.explore3,
      category: "Women",
      brand: "Zara",
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Pink", "White", "Blue", "Gray"],
      isNew: false,
      inStock: true,
      rating: 4.3,
      reviews: 74,
      description: "Comfortable casual wear set perfect for everyday activities. Made from soft, breathable fabric for all-day comfort."
    },
    {
      id: 4,
      name: "Premium Footwear",
      price: 89.00,
      originalPrice: 119.00,
      image: assets.explore4,
      category: "Shoes",
      brand: "Nike",
      sizes: ["7", "8", "9", "10", "11", "12"],
      colors: ["Black", "White", "Gray", "Blue"],
      isNew: false,
      inStock: true,
      rating: 4.6,
      reviews: 203,
      description: "High-quality premium footwear designed for comfort and style. Features advanced cushioning and durable construction."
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

  return (
    <div className="explore-container">
      <div className="explore-header">
        <h2 className="explore-title">Explore Our Collections</h2>
      </div>
     
      <div className="collections-grid">
        {collections.map((item) => (
          <div key={item.id} className="collection-card" onClick={() => handleProductClick(item)}>
            <div className="card-image-container">
              <img src={item.image} alt={item.name} className="card-image" />
              {item.isNew && <span className="new-badge">NEW</span>}
            </div>
            <div className="card-content">
              <h3 className="item-name">{item.name}</h3>
              <div className="item-pricing">
                {item.originalPrice && (
                  <span className="original-prices">${item.originalPrice.toFixed(2)}</span>
                )}
                <span className="current-prices">${item.price.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
     
      <div className="explore-footer">
        <button className="explore-more-btn" onClick={handleExploreMoreClick}>
          Explore More
          <img src={assets.rightarrow} alt="arrow" className="arrow-icon" />
        </button>
      </div>
    </div>
  )
}

export default Explore
