import type { Product } from "../types/product"
import { useCartStore } from "../store/cartStore"
import { Link } from "react-router-dom"

export default function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add)

  return (
    <div className="card product-card shadow-sm h-100">
      <img
        src={product.image}
        className="card-img-top p-3"
        style={{ height: 140, objectFit: "contain" }}
      />

      <div className="card-body d-flex flex-column">
        <small className="text-muted">{product.brand}</small>
        <h6 style={{ fontSize: "0.9rem" }}>{product.name}</h6>

        <div className="mt-auto">
          <h5 className="text-dark fw-bold">${product.price}</h5>

          <Link
            to={`/product/${product.id}`}
            className="btn btn-outline-secondary w-100 mt-2"
          >
            Ver producto
          </Link>

          <button
            className="btn btn-dark w-100 mt-2"
            onClick={() => add(product)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  )
}
