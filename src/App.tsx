import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import PlaceholderPage from './components/PlaceholderPage'

const routes = [
  { path: '/', title: 'pages.home' },
  { path: '/shop', title: 'pages.shop' },
  { path: '/products/:slug', title: 'pages.product' },
  { path: '/gifts', title: 'pages.gifts' },
  { path: '/customize', title: 'pages.customize' },
  { path: '/cart', title: 'pages.cart' },
  { path: '/checkout', title: 'pages.checkout' },
  { path: '/about', title: 'pages.about' },
  { path: '/contact', title: 'pages.contact' },
  { path: '/faq', title: 'pages.faq' },
  { path: '/candle-care', title: 'pages.candleCare' },
  { path: '/shipping', title: 'pages.shipping' },
  { path: '/returns', title: 'pages.returns' },
  { path: '*', title: 'pages.notFound' },
]

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={<PlaceholderPage titleKey={r.title} />} />
        ))}
      </Route>
    </Routes>
  )
}