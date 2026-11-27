import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Protected() { const { usuario,cargando } = useAuth(); const location = useLocation(); return cargando ? <p role="status">Verificando sesión…</p> : usuario ? <Outlet/> : <Navigate to="/ingresar" state={{ desde: location.pathname }} replace/> }
