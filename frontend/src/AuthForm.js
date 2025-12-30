import React, { useState } from 'react';



function AuthForm({ onAuthChange }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const url = isLogin
      ? 'http://localhost:5000/api/auth/login'
      : 'http://localhost:5000/api/auth/register';
    try {
      const body = isLogin
        ? { username, password }
        : { username, password, fullName, phone, email, address };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Lỗi');
      setMessage(isLogin ? 'Đăng nhập thành công!' : 'Đăng ký thành công!');
      if (isLogin && data.username) {
        localStorage.setItem('username', data.username);
        localStorage.setItem('isAdmin', data.isAdmin);
        localStorage.setItem('fullName', data.fullName || '');
        localStorage.setItem('phone', data.phone || '');
        localStorage.setItem('email', data.email || '');
        localStorage.setItem('address', data.address || '');
        if (onAuthChange) onAuthChange();
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div style={{border: '1px solid #ccc', padding: 16, maxWidth: 350, margin: '16px auto'}}>
      <h2>{isLogin ? 'Đăng nhập' : 'Đăng ký'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tên đăng nhập"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          style={{width: '100%', marginBottom: 8}}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{width: '100%', marginBottom: 8}}
        />
        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Họ tên"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              required
              style={{width: '100%', marginBottom: 8}}
            />
            <input
              type="text"
              placeholder="Số điện thoại"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
              style={{width: '100%', marginBottom: 8}}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{width: '100%', marginBottom: 8}}
            />
            <input
              type="text"
              placeholder="Địa chỉ"
              value={address}
              onChange={e => setAddress(e.target.value)}
              required
              style={{width: '100%', marginBottom: 8}}
            />
          </>
        )}
        <button type="submit" style={{width: '100%', marginBottom: 8}}>
          {isLogin ? 'Đăng nhập' : 'Đăng ký'}
        </button>
      </form>
      <button onClick={() => setIsLogin(!isLogin)} style={{width: '100%'}}>
        {isLogin ? 'Chưa có tài khoản? Đăng ký' : 'Đã có tài khoản? Đăng nhập'}
      </button>
      {message && <div style={{marginTop: 8, color: message.includes('thành công') ? 'green' : 'red'}}>{message}</div>}
    </div>
  );
}

export default AuthForm;
