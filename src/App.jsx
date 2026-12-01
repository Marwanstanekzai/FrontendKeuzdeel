import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  // Haal de categorieën op met de Fetch API
  useEffect(() => {
    fetch('/categories.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Data kon niet worden opgehaald')
        }

        return response.json()
      })
      .then((data) => {
        setCategories(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  return (
    <div className="website">

      {/* Navigatie */}
      <header className="header">
        <nav className="navbar" aria-label="Main navigation">
          <a href="#home" className="logo">Florist</a>

          <ul id="main-menu" className={menuOpen ? 'show-menu' : ''}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#categories" onClick={() => setMenuOpen(false)}>Roses</a></li>
            <li><a href="#categories" onClick={() => setMenuOpen(false)}>Bouquets</a></li>
            <li><a href="#categories" onClick={() => setMenuOpen(false)}>Plants</a></li>
            <li><a href="#shop" onClick={() => setMenuOpen(false)}>Gifts</a></li>
            <li><a href="#shop" onClick={() => setMenuOpen(false)}>Location</a></li>
          </ul>

          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
          >
            <span aria-hidden="true">☰</span>
          </button>
        </nav>
      </header>

      <main>

        {/* Hero */}
        <section className="hero" id="home">
          <div className="hero-content">
            <h1>Fresh Flowers, Thoughtfully Arranged</h1>

            <p>
              Seasonal blooms crafted for everyday moments and meaningful
              occasions. Sourced responsibly and arranged with care.
            </p>

            <a href="#categories" className="hero-button">
              Shop Flowers
            </a>
          </div>

          <div className="hero-image">
            <img
              src="/images/hero.jpg"
              alt="A smiling couple with a bouquet of fresh flowers"
            />
          </div>
        </section>

        {/* Categorieën ophalen met Fetch */}
        <section className="categories" id="categories" aria-label="Flower categories">

          {loading && <p>Categories worden geladen...</p>}

          {error && <p className="error" role="alert">{error}</p>}

          {!loading && !error && categories.map((category) => (
            <article className="category-card" key={category.id}>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </article>
          ))}

        </section>

        {/* Winkel */}
        <section className="shop" id="shop">
          <div className="shop-image">
            <img
              src="/images/shop.jpg"
              alt="A colourful flower arrangement with sunflowers"
              loading="lazy"
            />
          </div>

          <div className="shop-content">
            <h2>Visit Our Shop</h2>

            <address>
              <p>123 Flower Street</p>
              <p>Garden District</p>
              <p>Bloomtown, BT 45678</p>
            </address>

            <p>Open Monday to Saturday</p>
            <p>
              <time dateTime="09:00">9:00 AM</time> – <time dateTime="18:00">6:00 PM</time>
            </p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home">Instagram</a>
        <a href="#home">Facebook</a>
        <a href="#home">Pinterest</a>
        <a href="#home">Twitter</a>
      </footer>

    </div>
  )
}

export default App