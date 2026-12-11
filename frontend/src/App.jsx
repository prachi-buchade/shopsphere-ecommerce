
import { useState } from 'react'; // NEW
import './App.css';

function App() {

  // NEW: Store the number of products in cart
  const [cartCount, setCartCount] = useState(0);

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      image: "🎧"
    },
    {
      id: 2,
      name: "Running Shoes",
      price: 2499,
      image: "👟"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 3499,
      image: "⌚"
    },
    {
      id: 4,
      name: "Travel Backpack",
      price: 999,
      image: "🎒"
    }
  ];

  return (
    <div className="website">

      <nav className="navbar">

        <h2 className="logo">ShopSphere</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for products..."
          />
          <button>Search</button>
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Cart 🛒 ({cartCount})</a> #it add the items in cart and increment cart count when user click on add to cart button
        </div>

      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Perfect Style</h1>
          <p>
            Explore the latest trends and find products
            that match your lifestyle.
          </p>
          <button className="shop-button">
            Shop Now
          </button>
        </div>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-list">
          <div className="category">Electronics</div>
          <div className="category">Fashion</div>
          <div className="category">Footwear</div>
          <div className="category">Accessories</div>
        </div>
      </section>

      <section className="products">
        <h2>Featured Products</h2>

        <div className="product-list">

          {products.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                {product.image}
              </div>

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <button onClick={() => setCartCount(cartCount + 1)}> # Increment cart count when user clicks on "Add to Cart"
                Add to Cart
              </button>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default App;
