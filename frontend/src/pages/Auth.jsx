import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Auth({ registro = false }) {
  const [form, setForm] = useState({ nombre:'',email:'',password:'' })
  const [error,setError] = useState(''); const [ocupado,setOcupado] = useState(false)
  const { autenticar, usuario } = useAuth(); const navegar = useNavigate(); const location = useLocation()
  async function enviar(e) {
    e.preventDefault(); setError('')
    if (registro && form.nombre.trim().length < 2) return setError('Ingresá un nombre de al menos dos caracteres.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Ingresá un correo válido.')
    if (form.password.length < (registro ? 8 : 1)) return setError('La contraseña debe tener al menos 8 caracteres.')
    setOcupado(true)
    try { await autenticar(registro ? 'registro' : 'login', form); navegar(location.state?.desde || '/', { replace:true }) }
    catch (e) { setError(e.message) } finally { setOcupado(false) }
  }
  if (usuario) return <section className="panel narrow"><h1>Ya iniciaste sesión</h1><Link to="/">Ir al catálogo</Link></section>
  return <section className="panel narrow"><p className="eyebrow">TU COMUNIDAD GAMER</p><h1>{registro ? 'Crear cuenta' : 'Iniciar sesión'}</h1><p>{registro ? 'Registrate para gestionar juegos y jugadores.' : 'Ingresá para administrar el catálogo.'}</p><form onSubmit={enviar} className="form">{registro && <label>Nombre<input required minLength="2" maxLength="100" value={form.nombre} onChange={e => setForm({...form,nombre:e.target.value})}/></label>}<label>Correo electrónico<input required type="email" value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label><label>Contraseña<input required type="password" minLength={registro ? 8 : 1} value={form.password} onChange={e => setForm({...form,password:e.target.value})}/></label>{error && <p className="error" role="alert">{error}</p>}<button disabled={ocupado} className="btn">{ocupado ? 'Procesando…' : registro ? 'Registrarme' : 'Ingresar'}</button></form><p>{registro ? '¿Ya tenés cuenta?' : '¿No tenés cuenta?'} <Link to={registro ? '/ingresar' : '/registro'}>{registro ? 'Ingresá' : 'Registrate'}</Link></p></section>
}
