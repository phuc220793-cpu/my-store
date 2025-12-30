

import React, { useEffect, useState } from 'react';
import { useCart } from './CartContext';

import AddProductForm from './AddProductForm';
import ProductEditForm from './ProductEditForm';




function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const isLoggedIn = !!localStorage.getItem('username');
  const isAdmin = localStorage.getItem('username') === 'admin';

  // Hàm reload sản phẩm sau khi thêm mới hoặc tìm kiếm/lọc
  const reloadProducts = () => {
    setLoading(true);
    let url = '/api/products';
    const params = [];
    if (search) params.push(`search=${encodeURIComponent(search)}`);
    if (category) params.push(`category=${encodeURIComponent(category)}`);
    if (params.length) url += '?' + params.join('&');
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Lỗi khi lấy sản phẩm');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    reloadProducts();
    // eslint-disable-next-line
  }, [search, category]);

  if (loading) return <div>Đang tải sản phẩm...</div>;
  if (error) return <div>Lỗi: {error}</div>;

  return (
    <div>
      {isAdmin && <AddProductForm onAdd={reloadProducts} />}
      <h2>Danh sách sản phẩm</h2>
      <div style={{marginBottom:12}}>
        <input
          placeholder="Tìm kiếm theo tên..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{marginRight:8}}
        />
        <input
          placeholder="Lọc theo loại..."
          value={category}
          onChange={e => setCategory(e.target.value)}
        />
        <button onClick={reloadProducts} style={{marginLeft:8}}>Tìm/Lọc</button>
        <button onClick={() => { setSearch(''); setCategory(''); }} style={{marginLeft:8}}>Xóa lọc</button>
      </div>
      {message && <div style={{color: 'red', marginBottom: 8}}>{message}</div>}
      <div className="product-list">
        {products.map(product => (
          <div key={product._id} className="product-card">
            {editId === product._id ? (
              <ProductEditForm
                product={product}
                onSave={() => { setEditId(null); reloadProducts(); }}
                onCancel={() => setEditId(null)}
              />
            ) : (
              <>
                {product.image && (
                  <img src={product.image} alt={product.name} style={{width: '100%', maxHeight: 180, objectFit: 'cover', marginBottom: 8}} />
                )}
                <h3>{product.name}</h3>
                <p>Giá: {product.price} VND</p>
                <p>{product.description}</p>
                <p>Còn lại: {product.countInStock}</p>
                <button
                  onClick={() => {
                    if (isLoggedIn) {
                      addToCart(product);
                      setMessage('Đã thêm vào giỏ hàng!');
                      setTimeout(() => setMessage(''), 1500);
                    } else {
                      setMessage('Bạn cần đăng nhập để thêm vào giỏ hàng!');
                    }
                  }}
                  style={{marginTop: 8}}
                  disabled={!isLoggedIn}
                >
                  Thêm vào giỏ hàng
                </button>
                {isAdmin && (
                  <>
                    <button style={{marginLeft:8}} onClick={() => setEditId(product._id)}>Sửa</button>
                    <button style={{marginLeft:8, color:'red'}} onClick={async () => {
                      if(window.confirm('Bạn chắc chắn muốn xóa?')) {
                        const res = await fetch(`/api/products/${product._id}`, {
                          method: 'DELETE', credentials: 'include'
                        });
                        if (res.ok) reloadProducts();
                        else setMessage('Lỗi xóa sản phẩm');
                      }
                    }}>Xóa</button>
                  </>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
