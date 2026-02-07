import { useCartStore } from "../store/cartStore"

export default function CartItem({ item }: any) {
  const remove = useCartStore((s) => s.remove)

  return (
    <div className="card mb-3 shadow-sm border-0">
      <div className="row g-0 align-items-center">
        <div className="col-md-3">
          <img src={item.image} className="img-fluid rounded-start p-2" />
        </div>

        <div className="col-md-6">
          <div className="card-body">
            <h6 className="fw-bold">{item.name}</h6>
            <small>Cantidad: {item.qty}</small>
          </div>
        </div>

        <div className="col-md-3 text-end p-3">
          <h6>${item.price * item.qty}</h6>
          <button className="btn btn-sm btn-outline-danger" onClick={() => remove(item.id)}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}