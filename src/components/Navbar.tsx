import { Link } from "react-router-dom"
import { useCartStore } from "../store/cartStore"
import { useUserStore } from "../store/userStore"

export default function Navbar() {
  const cart = useCartStore((s) => s.cart)
  const user = useUserStore((s) => s.user)

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container position-relative">

        {/* LOGO */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          👟 TenisStore
        </Link>

        {/* TOGGLER CON BADGE */}
        <div className="position-relative d-lg-none">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* 🔴 BADGE */}
          {cart.length > 0 && (
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: "0.65rem" }}
            >
              {cart.length}
            </span>
          )}
        </div>

        {/* NAV LINKS */}
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navContent"
        >
          <div className="navbar-nav gap-3 text-center">

            <Link className="nav-link text-light fw-semibold" to="/">
              Inicio
            </Link>

            <Link className="nav-link text-light fw-semibold" to="/cart">
              🛒 Carrito ({cart.length})
            </Link>

            <Link className="nav-link text-light fw-semibold" to="/profile">
              👤 {user ? user.name : "Perfil"}
            </Link>

          </div>
        </div>

      </div>
    </nav>
  )
}