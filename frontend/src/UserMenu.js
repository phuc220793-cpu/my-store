import React, { useState } from 'react';

function ChangePasswordForm({ onClose }) {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch('http://localhost:5000/api/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ oldPassword, newPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Lỗi');
      setMessage('Đổi mật khẩu thành công!');
      setOldPassword(''); setNewPassword('');
      setTimeout(() => { setMessage(''); onClose(); }, 1200);
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{marginTop:8}}>
      <div><input type="password" placeholder="Mật khẩu cũ" value={oldPassword} onChange={e=>setOldPassword(e.target.value)} required style={{width:'100%',marginBottom:6}} /></div>
      <div><input type="password" placeholder="Mật khẩu mới" value={newPassword} onChange={e=>setNewPassword(e.target.value)} required style={{width:'100%',marginBottom:6}} /></div>
      <button type="submit" style={{width:'100%',background:'#1976d2',color:'#fff',border:'none',borderRadius:6,padding:6}}>Đổi mật khẩu</button>
      {message && <div style={{marginTop:6,color:message.includes('thành công')?'green':'red'}}>{message}</div>}
    </form>
  );
}

import AuthForm from './AuthForm';
function UserMenu({ onLogout, onAuthChange }) {
  const [open, setOpen] = useState(false);
  const [showChange, setShowChange] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [info, setInfo] = useState(null);
  const username = localStorage.getItem('username');
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  const fetchInfo = async () => {
    try {
      const res = await fetch('/api/users/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setInfo(data);
      }
    } catch {}
  };

  return (
    <div style={{zIndex:100}}>
      <span style={{cursor:'pointer',fontSize:28}} onClick={()=>{
        if (!username) setShowAuth(true);
        else {
          if (!open || !info) fetchInfo();
          setOpen(o=>!o);
        }
      }} title={username ? 'Tài khoản' : 'Đăng nhập'}>
        <span role="img" aria-label="user">👤</span>
      </span>
      {open && username && (
        <div style={{position:'absolute',right:0,top:36,background:'#fff',boxShadow:'0 2px 8px #0002',borderRadius:8,padding:16,minWidth:220}}>
          <div style={{marginBottom:8}}><b>{username}</b> {isAdmin && <span style={{color:'#1976d2'}}>(admin)</span>}</div>
          <button style={{width:'100%',marginBottom:6}} onClick={()=>setInfo(i=>!i ? fetchInfo() || true : null)}>Thông tin tài khoản</button>
          <button style={{width:'100%',marginBottom:6}} onClick={()=>{setShowChange(s=>!s);}}>Đổi mật khẩu</button>
          <button style={{width:'100%'}} onClick={onLogout}>Đăng xuất</button>
          {showChange && <ChangePasswordForm onClose={()=>setShowChange(false)} />}
        </div>
      )}
      {info && (
        <div style={{position:'fixed',top:'50%',left:'50%',transform:'translate(-50%,-50%)',background:'#fff',boxShadow:'0 2px 12px #0003',borderRadius:12,padding:24,minWidth:320,zIndex:999}}>
          <h3 style={{marginBottom:12}}>Thông tin tài khoản</h3>
          <div style={{fontSize:16,marginBottom:8}}>
            <div><b>Họ tên:</b> {info.fullName || localStorage.getItem('fullName') || '-'}</div>
            <div><b>SĐT:</b> {info.phone || localStorage.getItem('phone') || '-'}</div>
            <div><b>Email:</b> {info.email || localStorage.getItem('email') || '-'}</div>
            <div><b>Địa chỉ:</b> {info.address || localStorage.getItem('address') || '-'}</div>
          </div>
          <button style={{width:'100%',marginTop:8}} onClick={()=>setInfo(null)}>Đóng</button>
        </div>
      )}
      {showAuth && !username && (
        <div style={{position:'absolute',right:0,top:36,background:'#fff',boxShadow:'0 2px 8px #0002',borderRadius:8,padding:16,minWidth:320}}>
          <AuthForm onAuthChange={() => { setShowAuth(false); if(onAuthChange) onAuthChange(); }} />
          <button style={{width:'100%',marginTop:8}} onClick={()=>setShowAuth(false)}>Đóng</button>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
