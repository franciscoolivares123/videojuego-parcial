import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { juegosApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
const generos = ['accion','aventura','rpg','deportes','estrategia']
const plataformas = ['PC','PlayStation','Xbox','Nintendo Switch']
export default function Juegos() {
  const [juegos,setJuegos]=useState([]),[genero,setGenero]=useState(''),[plataforma,setPlataforma]=useState('')
  const [busqueda,setBusqueda]=useState(''),[error,setError]=useState(''),[loading,setLoading]=useState(true)
  const { usuario }=useAuth()
  useEffect(()=>{
    let activo=true;setLoading(true);setError('')
    juegosApi.listar({genero,plataforma}).then(d=>{if(activo)setJuegos(d)}).catch(e=>{if(activo)setError(e.message)}).finally(()=>{if(activo)setLoading(false)})
    return ()=>{activo=false}
  },[genero,plataforma])
  const visibles = juegos.filter(j => j.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()))
  return <>
    <section className="hero"><p className="eyebrow">EXPLORÁ · DESCUBRÍ · JUGÁ</p><h1>Encontrá tu <span>próximo nivel.</span></h1><p>Explorá títulos, descubrí nuevos géneros y sumá tus videojuegos favoritos.</p>{usuario && <Link className="btn" to="/videojuegos/nuevo">+ Agregar videojuego</Link>}</section>
    <section className="section"><div className="section-title"><h2>Catálogo de videojuegos</h2><span>{visibles.length} resultados</span></div>
      <div className="filter-bar"><label className="search-label">Buscar por nombre<input type="search" placeholder="Ej.: Minecraft" value={busqueda} onChange={e=>setBusqueda(e.target.value)}/></label><label className="search-label">Plataforma<select value={plataforma} onChange={e=>setPlataforma(e.target.value)}><option value="">Todas las plataformas</option>{plataformas.map(p=><option key={p} value={p}>{p}</option>)}</select></label></div>
      <div className="filters" aria-label="Filtrar por género"><button type="button" aria-pressed={!genero} className={!genero?'active':''} onClick={()=>setGenero('')}>Todos</button>{generos.map(g=><button type="button" aria-pressed={genero===g} className={genero===g?'active':''} key={g} onClick={()=>setGenero(g)}>{g==='rpg'?'RPG':g[0].toUpperCase()+g.slice(1)}</button>)}</div>
      {loading && <p role="status">Cargando videojuegos…</p>}{error && <p role="alert" className="error">{error} <button type="button" onClick={()=>setPlataforma('')}>Reiniciar filtro</button></p>}
      {!loading&&!error&&(visibles.length ? <div className="cards">{visibles.map(j=><Link className="game-card" key={j._id} to={`/videojuegos/${j._id}`}><img src={j.imagen} alt={`Portada de ${j.nombre}`} loading="lazy"/><div><span className="chip">{j.genero.toUpperCase()}</span><h3>{j.nombre}</h3><p>{j.descripcion}</p><span className="linktext">Ver detalle →</span></div></Link>)}</div> : <div className="empty">No encontramos videojuegos con esos filtros. <button type="button" className="text-button" onClick={()=>{setBusqueda('');setGenero('');setPlataforma('')}}>Limpiar filtros</button></div>)}
    </section>
  </>
}
