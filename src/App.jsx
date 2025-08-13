import './App.css'

function App() {
  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">Shadowzee Shop</div>
        <nav>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Deals</li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>

      {/* Hero Banner */}
      <section className="hero">
        <h1>Welcome to Shadowzee Shop</h1>
        <p>Your one-stop shop for quality bags and accessories</p>
        <button>Shop Now</button>
      </section>

      {/* Products Section */}
      <section className="products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          <div className="product-card">Product 1</div>
          <div className="product-card">Product 2</div>
          <div className="product-card">Product 3</div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Shadowzee Shop. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
