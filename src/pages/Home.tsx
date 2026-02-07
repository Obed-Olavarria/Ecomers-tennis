import { useEffect, useState } from "react"
import { APIs } from "../APIs/APIs"
import type { Product } from "../types/product"
import ProductCard from "../components/ProductCard"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    APIs.getProducts().then((data: Product[]) => setProducts(data))
  }, [])

  return (
    <div className="container my-4">
      <h2 className="fw-bold mb-4">Nuevos Lanzamientos</h2>

      <div className="row g-3">
        {products.map((p) => (
          <div key={p.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  )
}
