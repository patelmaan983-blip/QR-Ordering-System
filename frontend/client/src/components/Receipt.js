import React from "react";

function Receipt({ order }) {
  return (
    <div className="receipt">
      <h2>🧾 Receipt</h2>

      <p>Table: {order.table_number}</p>

      {order.items.map(item => (
        <div key={item._id}>
          {item.item_name} x {item.qty} = ₹{item.price * item.qty}
        </div>
      ))}

      <h3>Total: ₹{order.total_amount}</h3>
      <p>Status: {order.status}</p>
    </div>
  );
}

export default Receipt;