import React from 'react';
import { Trash2, Edit3, Eye } from 'lucide-react';

const ProductTable = ({ products, onDelete, onEdit, onView }) => {
  return (
    <div className="glass-card" style={{ marginTop: '1rem', overflowX: 'auto', padding: '0' }}>
      <table style={{ margin: '0' }}>
        <thead style={{ background: '#f8fafc' }}>
          <tr>
            <th style={{ padding: '1.5rem 1rem' }}>Id</th>
            <th style={{ padding: '1.5rem 1rem' }}>Product Name</th>
            <th style={{ padding: '1.5rem 1rem' }}>Price</th>
            <th style={{ padding: '1.5rem 1rem' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', padding: '3rem', color: '#64748b', fontSize: '1.1rem' }}>
                No products found.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td style={{ padding: '1.5rem 1rem' }}>{product.id}</td>
                <td style={{ padding: '1.5rem 1rem', fontWeight: 500, color: '#334155' }}>
                  {product.name}
                </td>
                <td style={{ padding: '1.5rem 1rem', color: '#475569' }}>
                  {product.price} $
                </td>
                <td style={{ padding: '1.5rem 1rem' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button 
                      onClick={() => onEdit(product)}
                      style={{ 
                        background: 'none', 
                        border: '2px solid #22c55e', 
                        color: '#22c55e', 
                        padding: '6px', 
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      title="Edit"
                    >
                      <Edit3 size={20} />
                    </button>
                    <button 
                      onClick={() => onView(product)}
                      style={{ 
                        background: 'none', 
                        border: '2px solid #3b82f6', 
                        color: '#3b82f6', 
                        padding: '6px', 
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      title="Details"
                    >
                      <Eye size={20} />
                    </button>
                    <button 
                      onClick={() => onDelete(product.id)}
                      style={{ 
                        background: 'none', 
                        border: '2px solid #ef4444', 
                        color: '#ef4444', 
                        padding: '6px', 
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      title="Delete"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
