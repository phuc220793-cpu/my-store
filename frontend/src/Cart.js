
import React from 'react';
import { useCart } from './CartContext';

function Cart({ onOrderSuccess }) {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [orderMsg, setOrderMsg] = React.useState('');
  const [open, setOpen] = React.useState(false);

  const handleOrder = async () => {
    setOrderMsg('');
    if (cart.length === 0) return;
    try {
      const items = cart.map(item => ({ product: item._id, quantity: item.quantity }));
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ items })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Lỗi đặt hàng');
      setOrderMsg('Đặt hàng thành công!');
      clearCart();
      if (onOrderSuccess) onOrderSuccess();
      setTimeout(() => setOrderMsg(''), 2000);
    } catch (err) {
      setOrderMsg(err.message);
    }
  };

  return (
    <div style={{position:'relative'}}>
      <span style={{cursor:'pointer',fontSize:28,position:'relative'}} onClick={()=>setOpen(o=>!o)} title="Giỏ hàng">
        <span role="img" aria-label="cart">🛒</span>
        {cart.length > 0 && (
          <span style={{position:'absolute',top:-6,right:-10,background:'red',color:'#fff',borderRadius:'50%',fontSize:13,padding:'2px 6px',minWidth:20,textAlign:'center'}}>{cart.length}</span>
        )}
      </span>
      {open && (
        <div style={{position:'absolute',right:0,top:36,background:'#fff',boxShadow:'0 2px 8px #0002',borderRadius:8,padding:16,minWidth:260,zIndex:999}}>
          <h3 style={{marginTop:0}}>Giỏ hàng</h3>
          {orderMsg && <div style={{color: 'green', marginBottom: 8}}>{orderMsg}</div>}
          {cart.length === 0 ? (
            <div>Giỏ hàng trống</div>
          ) : (
            <>
              <ul style={{maxHeight:150,overflowY:'auto',paddingLeft:18}}>
                {cart.map(item => (
                  <li key={item._id}>
                    <span><b>{item.name}</b> - {item.price} VND x {item.quantity}</span>
                    <button onClick={() => removeFromCart(item._id)} style={{marginLeft:8}}>Xóa</button>
                  </li>
                ))}
              </ul>
              <div style={{marginTop: 8}}><b>Tổng cộng:</b> {total} VND</div>
              <button onClick={clearCart} style={{marginTop:8}}>Xóa tất cả</button>
              <button className="order-btn" onClick={handleOrder} style={{marginLeft:8}}>Đặt hàng</button>
            </>
          )}
          <button style={{width:'100%',marginTop:8}} onClick={()=>setOpen(false)}>Đóng</button>
        </div>
      )}
    </div>
  );
}

export default Cart;
