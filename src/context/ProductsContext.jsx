import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { assets } from '../assets/assets'

const ProductsContext = createContext(null)

const seedProducts = [
  { id: 1, name: 'Women Pants Classic 1', price: 89.00, originalPrice: 109.00, image: assets.col1, category: 'Women', brand: 'women-pants', sizes: ['XS', 'S', 'M', 'L', 'XL'], isNew: true, inStock: true, rating: 4.5 },
  { id: 2, name: 'Women Pants Classic 2', price: 99.00, originalPrice: 119.00, image: assets.col2, category: 'Women', brand: 'women-pants', sizes: ['XS', 'S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 3, name: 'Women Pants Classic 3', price: 79.00, originalPrice: 99.00, image: assets.col3, category: 'Women', brand: 'women-pants', sizes: ['XS', 'S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 4, name: 'Women Pants Classic 4', price: 109.00, originalPrice: 129.00, image: assets.col4, category: 'Women', brand: 'women-pants', sizes: ['XS', 'S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 5, name: 'Women Pants Classic 5', price: 95.00, originalPrice: 115.00, image: assets.col5, category: 'Women', brand: 'women-pants', sizes: ['XS', 'S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 6, name: 'Women Sweatshirt Cozy 1', price: 129.00, originalPrice: 149.00, image: assets.col6, category: 'Women', brand: 'women-sweatshirts', sizes: ['S', 'M', 'L', 'XL'], isNew: true, inStock: true, rating: 4.5 },
  { id: 7, name: 'Women Sweatshirt Cozy 2', price: 119.00, originalPrice: 139.00, image: assets.col7, category: 'Women', brand: 'women-sweatshirts', sizes: ['S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 8, name: 'Women Sweatshirt Cozy 3', price: 139.00, originalPrice: 159.00, image: assets.col8, category: 'Women', brand: 'women-sweatshirts', sizes: ['S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 9, name: 'Women Sweatshirt Cozy 4', price: 99.00, originalPrice: 119.00, image: assets.col9, category: 'Women', brand: 'women-sweatshirts', sizes: ['S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 10, name: 'Women Sweatshirt Cozy 5', price: 149.00, originalPrice: 169.00, image: assets.col10, category: 'Women', brand: 'women-sweatshirts', sizes: ['S', 'M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 11, name: 'Women Top Trendy 1', price: 59.00, originalPrice: 79.00, image: assets.col11, category: 'Women', brand: 'women-tops', sizes: ['XS', 'S', 'M', 'L'], isNew: true, inStock: true, rating: 4.5 },
  { id: 12, name: 'Women Top Trendy 2', price: 69.00, originalPrice: 89.00, image: assets.col12, category: 'Women', brand: 'women-tops', sizes: ['XS', 'S', 'M', 'L'], isNew: false, inStock: true, rating: 4.5 },
  { id: 13, name: 'Women Top Trendy 3', price: 79.00, originalPrice: 99.00, image: assets.col13, category: 'Women', brand: 'women-tops', sizes: ['XS', 'S', 'M', 'L'], isNew: false, inStock: true, rating: 4.5 },
  { id: 14, name: 'Women Top Trendy 4', price: 89.00, originalPrice: 109.00, image: assets.col14, category: 'Women', brand: 'women-tops', sizes: ['XS', 'S', 'M', 'L'], isNew: false, inStock: true, rating: 4.5 },
  { id: 15, name: 'Women Top Trendy 5', price: 99.00, originalPrice: 119.00, image: assets.col15, category: 'Women', brand: 'women-tops', sizes: ['XS', 'S', 'M', 'L'], isNew: false, inStock: true, rating: 4.5 },
  { id: 16, name: 'Men Hoodie Comfy 1', price: 149.00, originalPrice: 169.00, image: assets.col16, category: 'Men', brand: 'men-hoodies', sizes: ['M', 'L', 'XL', 'XXL'], isNew: true, inStock: true, rating: 4.5 },
  { id: 17, name: 'Men Hoodie Comfy 2', price: 159.00, originalPrice: 179.00, image: assets.col17, category: 'Men', brand: 'men-hoodies', sizes: ['M', 'L', 'XL', 'XXL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 18, name: 'Men Hoodie Comfy 3', price: 169.00, originalPrice: 189.00, image: assets.col18, category: 'Men', brand: 'men-hoodies', sizes: ['M', 'L', 'XL', 'XXL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 19, name: 'Men Hoodie Comfy 4', price: 139.00, originalPrice: 159.00, image: assets.col19, category: 'Men', brand: 'men-hoodies', sizes: ['M', 'L', 'XL', 'XXL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 20, name: 'Men Hoodie Comfy 5', price: 179.00, originalPrice: 199.00, image: assets.col20, category: 'Men', brand: 'men-hoodies', sizes: ['M', 'L', 'XL', 'XXL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 21, name: 'Men Pants Flex 1', price: 119.00, originalPrice: 139.00, image: assets.col21, category: 'Men', brand: 'men-pants', sizes: ['M', 'L', 'XL'], isNew: true, inStock: true, rating: 4.5 },
  { id: 22, name: 'Men Pants Flex 2', price: 109.00, originalPrice: 129.00, image: assets.col22, category: 'Men', brand: 'men-pants', sizes: ['M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 23, name: 'Men Pants Flex 3', price: 99.00, originalPrice: 119.00, image: assets.col23, category: 'Men', brand: 'men-pants', sizes: ['M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 24, name: 'Men Pants Flex 4', price: 129.00, originalPrice: 149.00, image: assets.col24, category: 'Men', brand: 'men-pants', sizes: ['M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 25, name: 'Men Shirt Smart 1', price: 99.00, originalPrice: 119.00, image: assets.col25, category: 'Men', brand: 'men-shirts', sizes: ['M', 'L', 'XL'], isNew: true, inStock: true, rating: 4.5 },
  { id: 26, name: 'Men Shirt Smart 2', price: 89.00, originalPrice: 109.00, image: assets.col26, category: 'Men', brand: 'men-shirts', sizes: ['M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 27, name: 'Men Shirt Smart 3', price: 109.00, originalPrice: 129.00, image: assets.col27, category: 'Men', brand: 'men-shirts', sizes: ['M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 28, name: 'Men Shirt Smart 4', price: 119.00, originalPrice: 139.00, image: assets.col28, category: 'Men', brand: 'men-shirts', sizes: ['M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 29, name: 'Men Shirt Smart 5', price: 129.00, originalPrice: 149.00, image: assets.col29, category: 'Men', brand: 'men-shirts', sizes: ['M', 'L', 'XL'], isNew: false, inStock: true, rating: 4.5 },
  { id: 30, name: 'Kids Shirt Play 1', price: 49.00, originalPrice: 64.00, image: assets.col30, category: 'Kids', brand: 'kids-shirts', sizes: ['XS', 'S', 'M'], isNew: true, inStock: true, rating: 4.5 },
  { id: 31, name: 'Kids Shirt Play 2', price: 39.00, originalPrice: 54.00, image: assets.col31, category: 'Kids', brand: 'kids-shirts', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 },
  { id: 32, name: 'Kids Shirt Play 3', price: 59.00, originalPrice: 74.00, image: assets.col32, category: 'Kids', brand: 'kids-shirts', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 },
  { id: 33, name: 'Kids Shirt Play 4', price: 45.00, originalPrice: 60.00, image: assets.col33, category: 'Kids', brand: 'kids-shirts', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 },
  { id: 34, name: 'Kids Shirt Play 5', price: 55.00, originalPrice: 70.00, image: assets.col34, category: 'Kids', brand: 'kids-shirts', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 },
  { id: 35, name: 'Kids Pants Active 1', price: 44.00, originalPrice: 54.00, image: assets.col35, category: 'Kids', brand: 'kids-pants', sizes: ['XS', 'S', 'M'], isNew: true, inStock: true, rating: 4.5 },
  { id: 36, name: 'Kids Pants Active 2', price: 48.00, originalPrice: 58.00, image: assets.col36, category: 'Kids', brand: 'kids-pants', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 },
  { id: 37, name: 'Kids Pants Active 3', price: 52.00, originalPrice: 62.00, image: assets.col37, category: 'Kids', brand: 'kids-pants', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 },
  { id: 38, name: 'Kids Pants Active 4', price: 46.00, originalPrice: 56.00, image: assets.col38, category: 'Kids', brand: 'kids-pants', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 },
  { id: 39, name: 'Kids Pants Active 5', price: 50.00, originalPrice: 60.00, image: assets.col39, category: 'Kids', brand: 'kids-pants', sizes: ['XS', 'S', 'M'], isNew: false, inStock: true, rating: 4.5 }
]

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem('products_list')
      if (stored) {
        setProducts(JSON.parse(stored))
      } else {
        setProducts(seedProducts)
      }
    } catch {
      setProducts(seedProducts)
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('products_list', JSON.stringify(products))
    } catch {
      // ignore
    }
  }, [products])

  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      name: product.name,
      price: Number(product.price) || 0,
      originalPrice: Number(product.originalPrice || product.price) || 0,
      image: product.image, // can be asset path or data URL
      category: product.category || 'General',
      brand: product.brand || 'Generic',
      sizes: product.sizes && product.sizes.length ? product.sizes : ['M'],
      isNew: Boolean(product.isNew),
      inStock: product.inStock !== false,
      rating: Number(product.rating) || 4.0
    }
    setProducts(prev => [newProduct, ...prev])
  }

  const updateProduct = (id, updates) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
  }

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const value = useMemo(() => ({ products, addProduct, updateProduct, deleteProduct }), [products])

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  )
}

export const useProducts = () => useContext(ProductsContext)
