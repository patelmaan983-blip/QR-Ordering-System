import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Menu from "./components/Menu";
import Cart from "./components/Cart";
import Admin from "./components/Admin";
import QR from "./components/QR";

import "./App.css";

// ✅ Customer Page (popup cart yahi rahega)
function Customer() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const table = new URLSearchParams(window.location.search).get("table") || 1;

  return (
    <div>
      <h1 className="header">Welcome to Our Digital Menu 🍽️</h1>

      <Menu cart={cart} setCart={setCart} />

      {/* Floating Cart Button */}
      <div className="cart-fab" onClick={() => setShowCart(true)}>
        🍔
        {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
      </div>

      {/* Popup Cart */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>

          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
      
            <button className="close-btn" onClick={() => setShowCart(false)}>
              ×
            </button>
      
            <Cart cart={cart} setCart={setCart} table={table} />
      
          </div>
      
        </div>
      )}
    </div>
  );
}

// ✅ Main App with routing
function App() {
  return (
    <Router>
      <Routes>

        {/* Admin page */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/qr" element={<QR />} />
        {/* Customer page */}
        <Route path="/" element={<Customer />} />

      </Routes>
    </Router>
  );
}

export default App;