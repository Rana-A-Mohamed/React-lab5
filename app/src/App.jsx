import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductFormControlled from './components/ProductFormControlled';
import ProductTable from './components/ProductTable';

const API_URL = 'http://localhost:5000/products';

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchField, setSearchField] = useState('id');
  const [editingProduct, setEditingProduct] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [currentView, setCurrentView] = useState('table');

  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (newProduct) => {
    try {
      const maxId = products.reduce((max, p) => {
        const idNum = parseInt(p.id);
        return !isNaN(idNum) && idNum > max ? idNum : max;
      }, 0);
      
      const nextId = (maxId + 1).toString();
      const productWithId = { ...newProduct, id: nextId };

      console.log('Adding product with specific ID:', nextId);
      
      await axios.post(API_URL, productWithId);
      fetchProducts();
      setCurrentView('table');
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleUpdateProduct = async (updatedProduct) => {
    try {
      await axios.put(`${API_URL}/${updatedProduct.id}`, updatedProduct);
      fetchProducts();
      setEditingProduct(null);
      setCurrentView('table');
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  const handleDeleteProduct = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setCurrentView('form');
  };

  const handleViewDetails = (product) => {
    setViewingProduct(product);
    setCurrentView('details');
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setViewingProduct(null);
    setCurrentView('table');
  };

  const filteredProducts = products.filter(product => {
    const s = searchTerm.toLowerCase();
    if (!s) return true;

    if (searchField === 'id') return product.id.toString().includes(s);
    if (searchField === 'name') return product.name.toLowerCase().includes(s);
    if (searchField === 'price') return product.price.toString().includes(s);
    
    return true;
  });

  return (
    <div className="container">
      {currentView === 'table' && (
        <>
          <h1 style={{ color: '#64748b', fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Our Products</h1>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '2rem',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', gap: '0.5rem', flex: 1, maxWidth: '600px' }}>
              <select
                value={searchField}
                onChange={(e) => setSearchField(e.target.value)}
                style={{
                  padding: '12px',
                  borderRadius: '4px',
                  border: '1px solid #cbd5e1',
                  background: 'white',
                  cursor: 'pointer',
                  width: '100px',
                  fontWeight: '500'
                }}
              >
                <option value="id">ID</option>
                <option value="name">Name</option>
                <option value="price">Price</option>
              </select>
              <input
                type="text"
                placeholder={`Search by ${searchField}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  border: '1px solid #cbd5e1',
                  borderRadius: '4px',
                  padding: '12px',
                  flex: 1
                }}
              />
            </div>
            <button 
              onClick={() => { setEditingProduct(null); setCurrentView('form'); }}
              style={{
                background: 'linear-gradient(90deg, #ff416c 0%, #ff4b2b 100%)',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(255, 65, 108, 0.4)'
              }}
            >
              Add New Product
            </button>
          </div>

          <ProductTable 
            products={filteredProducts} 
            onDelete={handleDeleteProduct} 
            onEdit={handleEditClick}
            onView={handleViewDetails}
          />
        </>
      )}

      {currentView === 'form' && (
        <>
          <h1 style={{ color: '#64748b', fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Product Form</h1>
          <ProductFormControlled 
            onAddProduct={handleAddProduct} 
            editingProduct={editingProduct}
            onUpdateProduct={handleUpdateProduct}
            onCancelEdit={handleCancel}
          />
        </>
      )}

      {currentView === 'details' && viewingProduct && (
        <div className="glass-card" style={{ maxWidth: '600px', margin: '2rem auto', background: 'white' }}>
          <h1 style={{ color: '#64748b', marginBottom: '1.5rem', textAlign: 'center' }}>Product Details</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.2rem', padding: '1rem' }}>
            <p><strong>ID:</strong> {viewingProduct.id}</p>
            <p><strong>Name:</strong> {viewingProduct.name}</p>
            <p><strong>Price:</strong> {viewingProduct.price} $</p>
          </div>
          <button 
            className="btn btn-primary" 
            onClick={handleCancel}
            style={{ marginTop: '2rem', width: '100%', padding: '1rem' }}
          >
            Back to Products
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
