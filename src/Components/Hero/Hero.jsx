
import React, { useState, useEffect } from 'react'
import "./Hero.css"
import { assets } from '../../assets/assets'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
 
  // Array of hero images
  const heroImages = [
    assets.hero1,
    assets.hero2,
    assets.hero3,
    assets.hero4,
    assets.hero5
  ]

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroImages.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [heroImages.length])

  // Navigate to previous slide
  const prevSlide = () => {
    setCurrentSlide(prev =>
      prev === 0 ? heroImages.length - 1 : prev - 1
    )
  }

  // Navigate to next slide
  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % heroImages.length)
  }

  // Navigate to specific slide
  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <div className="hero-carousel">
      <div className="carousel-container">
        {/* Left Arrow */}
        <button className="carousel-arrow carousel-arrow-left" onClick={prevSlide}>
          <span>&#8249;</span>
        </button>

        {/* Carousel Images */}
        <div className="carousel-slides">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={image} alt={`Hero ${index + 1}`} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button className="carousel-arrow carousel-arrow-right" onClick={nextSlide}>
          <span>&#8250;</span>
        </button>

        {/* Navigation Dots */}
        <div className="carousel-dots">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero