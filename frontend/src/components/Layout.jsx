import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Layout() {
  const { usuario, cerrarSesion } = useAuth()
  const [abierto, setAbierto] = useState(false)
  const location = useLocation()
  const cerrarMenu = () => setAbierto(false)
  return <>
    <header className="header"><div className="header-inner">
      <Link className="logo" to="/" onClick={cerrarMenu}>Tu<span>videojuego</span><small>ENCONTRÁ TU PRÓXIMO NIVEL</small></Link>
      <button className="menu-toggle" type="button" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} aria-controls="nav-principal" onClick={() => setAbierto(!abierto)}><span/><span/><span/></button>
      <nav id="nav-principal" className={abierto ? 'open' : ''} key={location.pathname} aria-label="Navegación principal">
        <NavLink end to="/" onClick={cerrarMenu}>Videojuegos</NavLink>
        <NavLink to="/jugadores" onClick={cerrarMenu}>Jugadores</NavLink>
        {usuario ? <><NavLink to="/videojuegos/nuevo" onClick={cerrarMenu}>+ Agregar juego</NavLink><span className="user-name">Hola, {usuario.nombre}</span><button type="button" onClick={() => { cerrarSesion(); cerrarMenu() }}>Cerrar sesión</button></> : <><NavLink to="/ingresar" onClick={cerrarMenu}>Iniciar sesión</NavLink><NavLink className="nav-signup" to="/registro" onClick={cerrarMenu}>Registrarme</NavLink></>}
      </nav>
    </div></header>
    <main className="container"><Outlet/></main>
    <footer className="footer">Tu<span>videojuego</span> · Tu próximo nivel empieza acá.</footer>
  </>
}
