import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import ContactPage from './pages/ContactPage'
import CartPage from './pages/CartPage'
import OrderPage from './pages/OrderPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/kr-5/" element={<HomePage/>}/>
        <Route path="/kr-5/catalog" element={<CatalogPage/>}/>
        <Route path="/kr-5/catalog/:id" element={<ProductPage/>}/>
        <Route path="/kr-5/contacts" element={<ContactPage/>}/>
        <Route path="/kr-5/cart" element={<CartPage/>}/>
        <Route path="/kr-5/order" element={<OrderPage/>}/>
        <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
