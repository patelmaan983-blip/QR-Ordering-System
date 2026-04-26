import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Menu({ cart, setCart }) {
  const [menu, setMenu] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/menu")
      .then(res => setMenu(res.data));
  }, []);

  // ✅ Categories
  const categories = ["All", ...new Set(menu.map(item => item.category))];

  // ✅ Filter (Category + Search)
  const filteredMenu = menu.filter(item => {
    const matchCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    const matchSearch =
      item.item_name.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  // ✅ Add to cart
  const addToCart = (item) => {
    const exist = cart.find(i => i._id === item._id);

    if (exist) {
      setCart(cart.map(i =>
        i._id === item._id
          ? { ...i, qty: i.qty + 1 }
          : i
      ));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  return (
    <div>

      {/* 🔍 SEARCH BAR */}
      <input
        type="text"
        placeholder="Search food..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🔥 CATEGORY FILTER */}
      <div className="category-bar">
        {categories.map(cat => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active-cat" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🍔 MENU */}
      <div className="menu-container">
        {filteredMenu.length > 0 ? (
          filteredMenu.map(item => (
            <div
              key={item._id}
              className="card"
              onClick={() => setSelectedItem(item)}
            >
              <img
                src={item.image_url || "https://source.unsplash.com/300x200/?food"}
                alt=""
              />

              <div className="card-content">
                <div className="card-title">{item.item_name}</div>
                <div className="card-price">₹{item.price}</div>

                <button
                  className="btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(item);
                  }}
                >
                  Add
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center" }}>No items found 😢</p>
        )}
      </div>

      {/* 🔥 ITEM POPUP */}
      {selectedItem && (
        <div
          className="item-popup"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="item-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedItem.image_url} alt="" />

            <h2>{selectedItem.item_name}</h2>
            <p>{selectedItem.description || "Delicious food item 🍽️"}</p>
            <h3>₹{selectedItem.price}</h3>

            <button
              className="btn"
              onClick={() => addToCart(selectedItem)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Menu;