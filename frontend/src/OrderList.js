import React, { useEffect, useState } from 'react';

function OrderList({ refresh }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/orders', { credentials: 'include' })
      .then(res => {
        if (!res.ok) throw new Error('Lỗi khi lấy đơn hàng');
        return res.json();
      })
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [refresh]);

  if (loading) return <div>Đang tải đơn hàng...</div>;
  if (error) return <div>Lỗi: {error}</div>;

  return (
    <div>
      <h2>Danh sách đơn hàng</h2>
      {orders.length === 0 ? (
        <div>Chưa có đơn hàng nào.</div>
      ) : (
        <ul>
          {orders.map(order => (
            <li key={order._id} style={{marginBottom: 16, border: '1px solid #ccc', padding: 8}}>
              <div><b>Mã đơn:</b> {order._id}</div>
              <div><b>Ngày đặt:</b> {new Date(order.createdAt).toLocaleString()}</div>
              <div><b>Sản phẩm:</b>
                <ul>
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.product?.name || item.product} x {item.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OrderList;
