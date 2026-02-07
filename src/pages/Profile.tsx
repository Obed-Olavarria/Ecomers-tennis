import { useEffect } from "react"
import { APIs } from "../APIs/APIs"
import { useUserStore } from "../store/userStore"
import ProfileInfo from "../components/ProfileInfo"

export default function Profile() {
  const { user, setUser, logout } = useUserStore()

  useEffect(() => {
    APIs.getProfile().then((u: any) => setUser(u))
  }, [])

  return (
    <div className="container py-5 d-flex justify-content-center">
      {!user ? <div>Cargando perfil...</div> : <ProfileInfo user={user} onLogout={logout} />}
    </div>
  )
}