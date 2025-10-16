import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import About from './pages/About'
import Contacts from './pages/Contacts'
import { StoreProvider, useStore } from './store/StoreContext'

function Header() {
  const { cart } = useStore()
  const count = cart.reduce((s, i) => s + i.qty, 0)
  return (
    <header className="header">
      <div className="header-inner container">
        <div className="brand">Магазин (React)</div>
        <nav className="menu">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/cart">Корзина ({count})</NavLink>
          <NavLink to="/about">О нас</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<p>Страница не найдена</p>} />
        </Routes>
        <footer className="footer">© {new Date().getFullYear()} • React + Vite</footer>
      </main>
    </StoreProvider>
  )
}
