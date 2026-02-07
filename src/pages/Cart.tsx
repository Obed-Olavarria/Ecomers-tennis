import { useCartStore } from "../store/cartStore"
import CartItem from "../components/CartItem"

export default function Cart() {
  const cart = useCartStore((s) => s.cart)
  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0)

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Tu carrito</h2>

      <div className="row">
        <div className="col-md-8">
          {cart.map((i) => (
            <CartItem key={i.id} item={i} />
          ))}
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-4">
            <h5 className="fw-bold">Resumen</h5>
            <hr />
            <p>Total productos: {cart.length}</p>
            <h4 className="fw-bold">${total}</h4>
            <button className="btn btn-success w-100 mt-3">Pagar</button>
          </div>
        </div>
      </div>
    </div>
  )
}