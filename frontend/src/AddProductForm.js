import React, { useState } from 'react';

function AddProductForm({ onAdd }) {
  const [form, setForm] = useState({
    name: '', price: '', description: '', image: '', category: '', countInStock: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          countInStock: Number(form.countInStock)
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Lỗi');
      setMessage('Thêm sản phẩm thành công!');
      setForm({ name: '', price: '', description: '', image: '', category: '', countInStock: '' });
      if (onAdd) onAdd();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{background:'#fff',padding:16,borderRadius:8,boxShadow:'0 2px 8px #0001',maxWidth:400,margin:'16px auto'}}>
      <h3>Thêm sản phẩm mới</h3>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Tên sản phẩm" required style={{width:'100%',marginBottom:8}} />
      <input name="price" value={form.price} onChange={handleChange} placeholder="Giá" type="number" required style={{width:'100%',marginBottom:8}} />
      <input name="image" value={form.image} onChange={handleChange} placeholder="Link ảnh (nếu có)" style={{width:'100%',marginBottom:8}} />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Danh mục" style={{width:'100%',marginBottom:8}} />
      <input name="countInStock" value={form.countInStock} onChange={handleChange} placeholder="Số lượng" type="number" required style={{width:'100%',marginBottom:8}} />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Mô tả" style={{width:'100%',marginBottom:8}} />
      <button type="submit" style={{width:'100%',background:'#1976d2',color:'#fff',padding:8,border:'none',borderRadius:6}}>Thêm sản phẩm</button>
      {message && <div style={{marginTop:8,color:message.includes('thành công')?'green':'red'}}>{message}</div>}
    </form>
  );
}

export default AddProductForm;
