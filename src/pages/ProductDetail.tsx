import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { APIs } from "../APIs/APIs"
import type { Product } from "../types/product"
import { useCartStore } from "../store/cartStore"

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const add = useCartStore((s) => s.add)

  useEffect(() => {
    APIs.getProducts().then((products) => {
      const found = products.find((p) => p.id === Number(id))
      setProduct(found || null)
    })
  }, [id])

  if (!product) return <div className="container mt-5">Producto no encontrado</div>

  return (
    <div className="container mt-5">
      <div className="row g-4">

        {/* Imagen grande */}
        <div className="col-md-5 text-center">
          <img
            src={product.image}
            className="img-fluid p-3"
            style={{ maxHeight: 350, objectFit: "contain" }}
          />
        </div>

        {/* Info */}
        <div className="col-md-7">
          <small className="text-muted">{product.brand}</small>
          <h2 className="fw-bold">{product.name}</h2>
          <h3 className="text-dark fw-bold mt-3">${product.price}</h3>

          <p className="mt-3 text-muted">
            Tenis deportivos de alta calidad, cómodos y con diseño moderno.
            Perfectos para uso diario o entrenamiento.
          </p>

          <button
            className="btn btn-dark btn-lg mt-3"
            onClick={() => add(product)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  )
}