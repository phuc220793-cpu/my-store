import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import OrderList from './OrderList';
import AuthForm from './AuthForm';
import { CartProvider } from './CartContext';
import Cart from './Cart';
import UserMenu from './UserMenu';
import Home from './Home';

function App() {
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState('home');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setRefresh(r => !r); // Force re-render
  };

  const handleAuthChange = () => {
    setRefresh(r => !r);
  };

  return (
    <CartProvider>
      <div className="app-container">
        <h1 style={{cursor:'pointer'}} onClick={()=>setPage('home')}>Chào mừng đến với My Store!</h1>
        <div style={{marginBottom:16}}>
          <button onClick={()=>setPage('home')}>Trang chủ</button>
          <button onClick={()=>setPage('products')}>Sản phẩm</button>
          <button onClick={()=>setPage('orders')}>Đơn hàng</button>
        </div>
        <div style={{position:'fixed',top:18,right:32,display:'flex',alignItems:'center',gap:18,zIndex:200,minWidth:100}}>
          <Cart onOrderSuccess={() => setRefresh(r => !r)} />
          <UserMenu onLogout={handleLogout} onAuthChange={handleAuthChange} />
        </div>
        {page === 'home' && <Home />}
        {page === 'products' && <ProductList />}
        {page === 'orders' && <OrderList refresh={refresh} />}
      </div>
    </CartProvider>
  );
}

export default App;
