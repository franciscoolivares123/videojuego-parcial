import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { jugadoresApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
export default function Jugadores(){
  const {usuario,token}=useAuth(),[jugadores,setJugadores]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState(false)
  function cargar(){jugadoresApi.listar().then(setJugadores).catch(e=>setError(e.message))}
  useEffect(()=>{cargar()},[])
  async function borrar(id){if(!window.confirm('¿Eliminar este jugador?'))return;setBusy(true);try{await jugadoresApi.eliminar(id,token);cargar()}catch(e){setError(e.message)}finally{setBusy(false)}}
  return <section className="section"><div className="section-title"><div><p className="eyebrow">NUESTRA COMUNIDAD</p><h1>Jugadores</h1><p>Conocé a los jugadores de la comunidad.</p></div>{usuario&&<Link className="btn" to="/jugadores/nuevo">+ Registrar jugador</Link>}</div>{error&&<p className="error">{error}</p>}<div className="cards">{jugadores.map(j=><article className="game-card player" key={j._id}><img src={j.foto} alt={`Foto de ${j.nombre}`}/><div><span className="chip">JUGADOR</span><h3>{j.nombre}</h3><p>{j.descripcion}</p>{usuario&&<div className="actions"><Link className="btn secondary" to={`/jugadores/${j._id}/editar`}>Editar</Link><button className="btn danger" disabled={busy} onClick={()=>borrar(j._id)}>Eliminar</button></div>}</div></article>)}</div>{!jugadores.length&&!error&&<p>No hay jugadores registrados todavía.</p>}</section>
}
