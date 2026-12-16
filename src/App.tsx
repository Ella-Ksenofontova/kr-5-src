import './App.css'
import { Routes, Route, HashRouter } from 'react-router'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import ContactPage from './pages/ContactPage'
import CartPage from './pages/CartPage'
import OrderPage from './pages/OrderPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/kr-5-src/" element={<HomePage/>}/>
        <Route path="/kr-5-src/catalog" element={<CatalogPage/>}/>
        <Route path="/kr-5-src/catalog/:id" element={<ProductPage/>}/>
        <Route path="/kr-5-src/contacts" element={<ContactPage/>}/>
        <Route path="/kr-5-src/cart" element={<CartPage/>}/>
        <Route path="/kr-5-src/order" element={<OrderPage/>}/>
        <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
    </HashRouter>
  )
}

export default App
