import { useState } from "react"
import { APIs } from "../APIs/APIs"
import { useUserStore } from "../store/userStore"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const setUser = useUserStore((s) => s.setUser)
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    const res: any = await APIs.login(email, password)
    if (res.success) {
      const user = await APIs.getProfile()
      setUser(user as any)
      navigate("/")
    } else alert("Credenciales incorrectas")
  }

  return (
    <div className="container d-flex justify-content-center py-5">
      <div className="card shadow p-4" style={{ width: 400 }}>
        <h4 className="fw-bold mb-3 text-center">Iniciar Sesión</h4>

        <input className="form-control mb-3" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
        <input className="form-control mb-3" type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />

        <button className="btn btn-dark w-100" onClick={handleLogin}>
          Entrar
        </button>
      </div>
    </div>
  )
}