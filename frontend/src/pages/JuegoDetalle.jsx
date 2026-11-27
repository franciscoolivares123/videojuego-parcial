import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { juegosApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
export default function JuegoDetalle(){
  const {id}=useParams(),{token,usuario}=useAuth(),navegar=useNavigate()
  const [juego,setJuego]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false)
  useEffect(()=>{juegosApi.obtener(id).then(setJuego).catch(e=>setError(e.message))},[id])
  async function borrar(){if(!window.confirm('¿Eliminar este videojuego?'))return;setBusy(true);try{await juegosApi.eliminar(id,token);navegar('/')}catch(e){setError(e.message);setBusy(false)}}
  if(error)return <section className="panel"><p className="error">{error}</p><Link to="/">Volver</Link></section>
  if(!juego)return <p>Cargando detalle…</p>
  return <section className="detail panel"><img src={juego.imagen} alt={`Portada de ${juego.nombre}`}/><div><Link to="/">← Volver al catálogo</Link><p className="eyebrow">{juego.genero.toUpperCase()}</p><h1>{juego.nombre}</h1><p>{juego.descripcion}</p><p><strong>Plataformas:</strong> {juego.plataformas.join(', ')}</p><div className="actions"><a className="btn" href={juego.link} target="_blank" rel="noopener noreferrer">Página del videojuego ↗</a>{usuario&&<><Link className="btn secondary" to={`/videojuegos/${id}/editar`}>Editar</Link><button disabled={busy} className="btn danger" onClick={borrar}>Eliminar</button></>}</div></div></section>
}
