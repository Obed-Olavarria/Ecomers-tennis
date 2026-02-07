import type { User } from "../types/user"

interface Props {
  user: User
  onLogout: () => void
}

export default function ProfileInfo({ user, onLogout }: Props) {
  return (
    <div className="card shadow-sm border-0 p-4" style={{ maxWidth: 500 }}>
      <h4 className="fw-bold mb-3">Mi Perfil</h4>
      <p><strong>Nombre:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>

      <button className="btn btn-danger w-100 mt-3" onClick={onLogout}>
        Cerrar sesión
      </button>
    </div>
  )
}