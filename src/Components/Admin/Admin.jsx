
import React, { useEffect, useState } from 'react';
import './Admin.css';
import { useProducts } from '../../context/ProductsContext';

const AdminHeader = () => {
return (
<header className="admin-header">
<div className="admin-header__logo">emmable</div>
<div className="admin-header__welcome">Welcome Admin</div>
</header>
);
};

const ProductsSection = () => {
const { products, addProduct, deleteProduct } = useProducts();
const [formOpen, setFormOpen] = useState(false);
const [formData, setFormData] = useState({
name: '',
price: '',
originalPrice: '',
category: '',
brand: '',
sizes: '',
isNew: false,
inStock: true,
rating: '',
image: ''
});

const handleImageChange = (e) => {
const file = e.target.files && e.target.files[0];
if (!file) return;
const reader = new FileReader();
reader.onload = () => {
setFormData(prev => ({ ...prev, image: reader.result }));
};
reader.readAsDataURL(file);
};

const handleSubmit = (e) => {
e.preventDefault();
const sizesArray = formData.sizes
.split(',')
.map(s => s.trim())
.filter(Boolean);
addProduct({
name: formData.name,
price: formData.price,
originalPrice: formData.originalPrice,
category: formData.category,
brand: formData.brand,
sizes: sizesArray,
isNew: formData.isNew,
inStock: formData.inStock,
rating: formData.rating,
image: formData.image
});
setFormOpen(false);
setFormData({ name: '', price: '', originalPrice: '', category: '', brand: '', sizes: '', isNew: false, inStock: true, rating: '', image: '' });
};

return (
<section className="admin-section">
<div className="section-header">
<h2 className="section-title">Products</h2>
<button className="btn-primary small" onClick={() => setFormOpen(true)}>Add Product</button>
</div>
{formOpen && (
<form className="admin-form" onSubmit={handleSubmit}>
<div className="form-grid">
<label>
<span>Name</span>
<input value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} required />
</label>
<label>
<span>Price</span>
<input type="number" step="0.01" value={formData.price} onChange={e => setFormData(p => ({ ...p, price: e.target.value }))} required />
</label>
<label>
<span>Original Price</span>
<input type="number" step="0.01" value={formData.originalPrice} onChange={e => setFormData(p => ({ ...p, originalPrice: e.target.value }))} />
</label>
<label>
<span>Category</span>
<input value={formData.category} onChange={e => setFormData(p => ({ ...p, category: e.target.value }))} />
</label>
<label>
<span>Brand</span>
<input value={formData.brand} onChange={e => setFormData(p => ({ ...p, brand: e.target.value }))} />
</label>
<label>
<span>Sizes (comma separated)</span>
<input value={formData.sizes} onChange={e => setFormData(p => ({ ...p, sizes: e.target.value }))} />
</label>
<label className="checkbox-inline">
<input type="checkbox" checked={formData.isNew} onChange={e => setFormData(p => ({ ...p, isNew: e.target.checked }))} />
<span>Is New</span>
</label>
<label className="checkbox-inline">
<input type="checkbox" checked={formData.inStock} onChange={e => setFormData(p => ({ ...p, inStock: e.target.checked }))} />
<span>In Stock</span>
</label>
<label>
<span>Rating</span>
<input type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={e => setFormData(p => ({ ...p, rating: e.target.value }))} />
</label>
<label>
<span>Image</span>
<input type="file" accept="image/*" onChange={handleImageChange} />
</label>
</div>
<div className="form-actions">
<button type="button" className="btn-secondary small" onClick={() => setFormOpen(false)}>Cancel</button>
<button type="submit" className="btn-primary small">Save</button>
</div>
</form>
)}

<div className="section-card">
<table className="admin-table">
<thead>
<tr>
<th>ID</th>
<th>Image</th>
<th>Name</th>
<th>Price</th>
<th>Category</th>
<th>Brand</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{products.length === 0 && (
<tr>
<td colSpan="7">No products</td>
</tr>
)}
{products.map(p => (
<tr key={p.id}>
<td>{p.id}</td>
<td>{p.image ? <img src={p.image} alt={p.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }} /> : '-'}</td>
<td>{p.name}</td>
<td>${Number(p.price).toFixed(2)}</td>
<td>{p.category}</td>
<td>{p.brand}</td>
<td>
<button className="btn-danger small" onClick={() => deleteProduct(p.id)}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
</section>
);
};

const OrdersSection = () => {
const [orders, setOrders] = useState([]);

useEffect(() => {
try {
const stored = JSON.parse(localStorage.getItem('admin_orders') || '[]');
setOrders(stored);
} catch {
setOrders([]);
}
}, []);

return (
<section className="admin-section">
<h2 className="section-title">Orders</h2>
<div className="section-card">
<table className="admin-table">
<thead>
<tr>
<th>Order #</th>
<th>Email</th>
<th>Product</th>
<th>Price</th>
<th>Qty</th>
<th>Status</th>
</tr>
</thead>
<tbody>
{orders.length === 0 && (
<tr>
<td colSpan="6">No orders yet</td>
</tr>
)}
{orders.map(order => (
order.items && order.items.length > 0 ? (
order.items.map((item, idx) => (
<tr key={`${order.orderId}-${idx}`}>
<td>{order.orderId}</td>
<td>{order.email}</td>
<td>{item.name}</td>
<td>${item.price?.toFixed ? item.price.toFixed(2) : Number(item.price).toFixed(2)}</td>
<td>{item.quantity}</td>
<td>Shipped</td>
</tr>
))
) : (
<tr key={order.orderId}>
<td>{order.orderId}</td>
<td>{order.email}</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>Shipped</td>
</tr>
)
))}
</tbody>
</table>
</div>
</section>
);
};

const Admin = () => {
const [activeTab, setActiveTab] = useState('products');

return (
<div className="admin-page">
<AdminHeader />
<div className="admin-layout">
<aside className="admin-sidebar">
<nav className="admin-nav">
<button
className={`admin-nav__item ${activeTab === 'products' ? 'is-active' : ''}`}
onClick={() => setActiveTab('products')}
>
Products
</button>
<button
className={`admin-nav__item ${activeTab === 'orders' ? 'is-active' : ''}`}
onClick={() => setActiveTab('orders')}
>
Orders
</button>
</nav>
</aside>
<main className="admin-content">
{activeTab === 'products' ? <ProductsSection /> : <OrdersSection />}
</main>
</div>
</div>
);
};

export default Admin;
