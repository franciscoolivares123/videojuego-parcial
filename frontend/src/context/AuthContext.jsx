import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../services/api'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem('videojuego_token'))
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(Boolean(token))
  useEffect(() => {
    let activo = true
    if (!token) { setCargando(false); return }
    api('/auth/yo', { token }).then(data => { if (activo) setUsuario(data.usuario) }).catch(() => {
      if (activo) { sessionStorage.removeItem('videojuego_token'); setToken(null); setUsuario(null) }
    }).finally(() => { if (activo) setCargando(false) })
    return () => { activo = false }
  }, [token])
  function cerrarSesion() { sessionStorage.removeItem('videojuego_token'); setToken(null); setUsuario(null) }
  async function autenticar(tipo, datos) {
    const resultado = await api(`/auth/${tipo}`, { method:'POST', body:JSON.stringify(datos) })
    sessionStorage.setItem('videojuego_token', resultado.token)
    setUsuario(resultado.usuario)
    setToken(resultado.token)
  }
  return <AuthContext.Provider value={{ usuario,token,cargando,autenticar,cerrarSesion }}>{children}</AuthContext.Provider>
}
export function useAuth() { return useContext(AuthContext) }
