import { getProducts } from './services/productService'
import { siteConfig } from './config/site'

export default function App() {
  return (
    <div className="p-8">
      <h1 className="text-4xl">{siteConfig.brandName}</h1>
      <p>{getProducts().length} products loaded</p>
      <img src={getProducts()[0].images[0]} className="mt-4 w-40 rounded-3xl" />
    </div>
  )
}
