import { validarJugador } from '../utils/validaciones'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { jugadoresApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
export default function JugadorForm(){
 const {id}=useParams(),editar=!!id,{token}=useAuth(),navegar=useNavigate()
 const [form,setForm]=useState({nombre:'',descripcion:'',foto:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(editar)
 useEffect(()=>{if(editar)jugadoresApi.obtener(id).then(d=>setForm({nombre:d.nombre,descripcion:d.descripcion,foto:d.foto})).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[id,editar])
 async function enviar(e){e.preventDefault();setError('');const falla=validarJugador(form);if(falla)return setError(falla);setBusy(true);try{if(editar)await jugadoresApi.editar(id,form,token);else await jugadoresApi.crear(form,token);navegar('/jugadores')}catch(e){setError(e.message)}finally{setBusy(false)}}
 if(loading)return <p role="status">Cargando jugador…</p>
 return <section className="panel narrow"><Link to="/jugadores">← Volver a jugadores</Link><p className="eyebrow">NUESTRA COMUNIDAD</p><h1>{editar?'Editar jugador':'Registrar jugador'}</h1><form className="form" onSubmit={enviar}><label>Nombre<input required maxLength="100" value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})}/></label><label>Descripción<textarea required rows="4" maxLength="2000" value={form.descripcion} onChange={e=>setForm({...form,descripcion:e.target.value})}/></label><label>URL de la foto<input type="url" required value={form.foto} onChange={e=>setForm({...form,foto:e.target.value})}/></label>{error&&<p className="error" role="alert">{error}</p>}<button className="btn" disabled={busy}>{busy?'Guardando…':editar?'Guardar cambios':'Registrar jugador'}</button></form></section>
}
