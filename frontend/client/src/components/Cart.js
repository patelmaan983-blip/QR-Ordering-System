import React, { useState } from "react";
import axios from "axios";
import Receipt from "./Receipt";
import "../App.css";

function Cart({ cart, setCart, table }) {

  const [showSuccess, setShowSuccess] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  // ➕ Increase Qty
  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item._id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    ));
  };

  // ➖ Decrease Qty
  const decreaseQty = (id) => {
    setCart(cart
      .map(item =>
        item._id === id
          ? { ...item, qty: item.qty - 1 }
          : item
      )
      .filter(item => item.qty > 0)
    );
  };

  // 💰 Total
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // 🧾 Save Order
  const placeOrder = async () => {
    await axios.post("http://localhost:5000/api/order", {
      table_number: table,
      items: cart,
      total_amount: total
    });

    // 🔥 Save for receipt
    setLastOrder({
      table_number: table,
      items: cart,
      total_amount: total,
      status: "Placed"
    });

    setCart([]);
  };

  // 💳 Payment
  const handlePayment = async () => {
    try {
      const res = await axios.post("http://localhost:5000/create-order", {
        amount: total
      });

      const order = res.data;

      const options = {
        key: "rzp_test_Sd60IlRtKfeEX4", // 🔥 replace
        amount: order.amount,
        currency: "INR",
        name: "Restaurant",
        description: "Food Order",

        handler: async function (response) {
          console.log("SUCCESS", response);

          await placeOrder();

          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 1500);
        },

        modal: {
          ondismiss: function () {
            alert("Payment Cancelled ❌");
          }
        },

        prefill: {
          name: "Customer",
          contact: "9999999999"
        },

        theme: {
          color: "#d4af37"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.log(err);
      alert("Payment Failed ❌");
    }
  };

  return (
    <div>

      {/* 🎉 Success Popup */}
      {showSuccess && (
        <div className="success-popup">🎉 Order Placed!</div>
      )}

      {/* 🛒 Cart Items */}
      {cart.map(item => (
        <div key={item._id} className="cart-row">

          <span className="cart-name">{item.item_name}</span>

          <div className="cart-controls">
            <button onClick={() => decreaseQty(item._id)}>−</button>
            <span>{item.qty}</span>
            <button onClick={() => increaseQty(item._id)}>+</button>
          </div>

        </div>
      ))}

      {/* 💰 Total */}
      <h3 className="cart-total">Total: ₹{total}</h3>

      {/* 💳 Payment Button */}
      <button className="order-btn" onClick={handlePayment}>
        Pay & Order 💳
      </button>

      {/* 🧾 Receipt */}
      {lastOrder && (
        <div className="receipt-popup" onClick={() => setLastOrder(null)}>
          
          <div className="receipt-box" onClick={(e) => e.stopPropagation()}>
            <Receipt order={lastOrder} />
          </div>
      
        </div>
      )}

    </div>
  );
}

export default Cart;