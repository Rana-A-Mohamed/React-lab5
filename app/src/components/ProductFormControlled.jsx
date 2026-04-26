import React, { useState, useEffect } from 'react';

const ProductFormControlled = ({ onAddProduct, editingProduct, onUpdateProduct, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: ''
  });

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        price: editingProduct.price
      });
    } else {
      setFormData({
        name: '',
        price: ''
      });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.price || formData.price <= 0) {
      alert('Please enter a valid product name and price.');
      return;
    }

    if (editingProduct) {
      onUpdateProduct({ ...formData, id: editingProduct.id });
    } else {
      onAddProduct(formData);
    }
    
    setFormData({ name: '', price: '' });
  };

  return (
    <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', background: 'white' }}>
      <form onSubmit={handleSubmit}>
        <div className="form-group" style={{ marginBottom: '2rem' }}>
          <label style={{ color: '#334155', fontSize: '1.1rem', marginBottom: '0.8rem' }}>Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
          />
        </div>
        <div className="form-group" style={{ marginBottom: '2rem' }}>
          <label style={{ color: '#334155', fontSize: '1.1rem', marginBottom: '0.8rem' }}>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0"
            style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            type="submit" 
            style={{ 
              background: 'linear-gradient(90deg, #ff416c 0%, #ff4b2b 100%)',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(255, 65, 108, 0.4)'
            }}
          >
            {editingProduct ? 'Update Product' : 'Add Product'}
          </button>
          <button 
            type="button" 
            className="btn btn-primary" 
            onClick={onCancelEdit}
            style={{ padding: '1rem 2rem' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductFormControlled;
