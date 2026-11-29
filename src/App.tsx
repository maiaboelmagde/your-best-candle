import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import PlaceholderPage from './components/PlaceholderPage'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import { useEffect } from 'react'
import Gifts from './pages/Gifts'
import Customize from './pages/Customize'

const routes = [
  { path: '/', element: <Home /> },
  { path: '/shop', element: <Shop /> },
  { path: '/products/:slug', element: <ProductDetails /> },
  { path: '/gifts', element: <Gifts /> },
  { path: '/customize', element: <Customize /> },
  { path: '/cart', element: <Cart /> },
  { path: '/checkout', element: <Checkout /> },
  { path: '/about', title: 'pages.about' },
  { path: '/contact', title: 'pages.contact' },
  { path: '/faq', title: 'pages.faq' },
  { path: '/candle-care', title: 'pages.candleCare' },
  { path: '/shipping', title: 'pages.shipping' },
  { path: '/returns', title: 'pages.returns' },
  { path: '*', title: 'pages.notFound' },
]

export default function App() {
  const pathName = useLocation().pathname;
  useEffect(() => {
    window.scrollTo({
      top: 0, left: 0,
      behavior: 'smooth'
    })
  }, [pathName]);

  return (
    <Routes>
      <Route element={<Layout />}>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={r.title ? <PlaceholderPage titleKey={r.title} /> : r.element} />
        ))}
      </Route>
    </Routes>
  )
}