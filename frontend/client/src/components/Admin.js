import React, { useEffect, useState } from "react";
import axios from "axios";
import io from "socket.io-client";
import "../App.css";

const socket = io("http://localhost:5000");

function Admin() {
  const [orders, setOrders] = useState([]);

  // 🔥 Fetch orders
  useEffect(() => {
    axios.get("http://localhost:5000/api/order")
      .then(res => {
        const uniqueOrders = res.data.filter(
          (order, index, self) =>
            index === self.findIndex(o => o._id === order._id)
        );
        setOrders(uniqueOrders);
      });
  }, []);

  // 🔥 Live updates
  useEffect(() => {
    socket.on("newOrder", (order) => {
      setOrders(prev => {
        const exists = prev.some(o => o._id === order._id);
        if (exists) return prev; // ❌ duplicate skip
        return [order, ...prev];
      });
    });

    socket.on("statusUpdate", (updated) => {
      setOrders(prev =>
        prev.map(o => o._id === updated._id ? updated : o)
      );
    });
  }, []);

  // 🔥 Update status
  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/order/status/${id}`, { status });
  };

  // 📊 Dashboard
  const totalOrders = orders.length;
  const revenue = orders.reduce((a, o) => a + o.total_amount, 0);
  const active = orders.filter(o => o.status !== "Served").length;

  return (
    <div>

      <h1 className="header">Admin Dashboard</h1>

      {/* 📊 Dashboard */}
      <div className="dashboard">
        <div>Total Orders: {totalOrders}</div>
        <div>Revenue: ₹{revenue}</div>
        <div>Active Orders: {active}</div>
      </div>

      {/* 📦 Orders */}
      {orders.map(order => (
        <div key={order._id} className="admin-card">

          <h3>Table {order.table_number}</h3>

          {order.items.map(item => (
            <div key={item._id}>
              {item.item_name} x {item.qty}
            </div>
          ))}

          <p>Total: ₹{order.total_amount}</p>
          <p>Status: {order.status}</p>

          <button onClick={() => updateStatus(order._id, "Cooking")}>Cooking</button>
          <button onClick={() => updateStatus(order._id, "Ready")}>Ready</button>
          <button onClick={() => updateStatus(order._id, "Served")}>Served</button>

        </div>
      ))}

    </div>
  );
}

export default Admin;