import React, { useState } from 'react';

function ProductEditForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.image,
    category: product.category,
    countInStock: product.countInStock
  });
  const [msg, setMsg] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await fetch(`/api/products/${product._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật');
      setMsg('Cập nhật thành công!');
      if (onSave) onSave();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{border:'1px solid #ccc',padding:12,marginBottom:8}}>
      <h3>Sửa sản phẩm</h3>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Tên" required />
      <input name="price" value={form.price} onChange={handleChange} placeholder="Giá" type="number" required />
      <input name="description" value={form.description} onChange={handleChange} placeholder="Mô tả" />
      <input name="image" value={form.image} onChange={handleChange} placeholder="Link ảnh" />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Loại" />
      <input name="countInStock" value={form.countInStock} onChange={handleChange} placeholder="Tồn kho" type="number" />
      <button type="submit">Lưu</button>
      <button type="button" onClick={onCancel}>Hủy</button>
      {msg && <div style={{color:'green'}}>{msg}</div>}
    </form>
  );
}

export default ProductEditForm;
