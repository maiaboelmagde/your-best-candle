import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import Gifts from './pages/Gifts'
import Customize from './pages/Customize'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import CandleCare from './pages/CandleCare'
import Shipping from './pages/Shipping'
import Returns from './pages/Returns'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        <Route path="/gifts" element={<Gifts />} />
        <Route path="/customize" element={<Customize />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/candle-care" element={<CandleCare />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}