import React, { useState, useEffect } from 'react';


function UserInfo({ onLogout }) {
  const [username, setUsername] = useState(localStorage.getItem('username') || '');

  useEffect(() => {
    const onStorage = () => setUsername(localStorage.getItem('username') || '');
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    setUsername(localStorage.getItem('username') || '');
  });

  if (!username) return null;

  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, marginBottom: 16}}>
      <span>Xin chào, <b>{username}</b></span>
      <button onClick={() => {
        onLogout();
        setUsername('');
      }}>Đăng xuất</button>
    </div>
  );
}

export default UserInfo;
