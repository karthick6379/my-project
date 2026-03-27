import React from 'react'
import './Categories.css'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const Categories = () => {
  const categories = [
    {
      name: 'Women',
      image: assets.women,
      id: 'women'
    },
    {
      name: 'Men',
      image: assets.men,
      id: 'men'
    },
    {
      name: 'Kids',
      image: assets.kids,
      id: 'kids'
    }
  ]

  const navigate = useNavigate()

  const handleCategoryClick = (categoryName) => {
    navigate(`/explore-all?category=${encodeURIComponent(categoryName)}`)
  }

  return (
    <div className="categories-container">
      <div className="categories-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className="category-card"
            style={{backgroundImage: `url(${category.image})`}}
            onClick={() => handleCategoryClick(category.name)}
          >
            <div className="category-overlay">
              <h2 className="category-name">{category.name}</h2>
              <button className="shop-now-btn">Shop Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories