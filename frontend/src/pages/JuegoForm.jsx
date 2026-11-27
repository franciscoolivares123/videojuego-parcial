import { validarJuego } from '../utils/validaciones'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { juegosApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
const opciones=['PC','PlayStation','Xbox','Nintendo Switch']
const inicial={nombre:'',descripcion:'',genero:'accion',plataformas:['PC'],link:'',imagen:''}
export default function JuegoForm(){
  const {id}=useParams(),editar=Boolean(id),navegar=useNavigate(),{token}=useAuth()
  const [form,setForm]=useState(inicial),[error,setError]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(editar)
  useEffect(()=>{if(editar)juegosApi.obtener(id).then(d=>setForm({nombre:d.nombre,descripcion:d.descripcion,genero:d.genero,plataformas:d.plataformas,link:d.link,imagen:d.imagen})).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[editar,id])
  const cambiar=e=>setForm({...form,[e.target.name]:e.target.value})
  const alternar=p=>setForm({...form,plataformas:form.plataformas.includes(p)?form.plataformas.filter(x=>x!==p):[...form.plataformas,p]})
  async function enviar(e){e.preventDefault();setError('');const falla=validarJuego(form);if(falla)return setError(falla);setBusy(true);try{const juego=editar?await juegosApi.editar(id,form,token):await juegosApi.crear(form,token);navegar(`/videojuegos/${juego._id}`)}catch(e){setError(e.message)}finally{setBusy(false)}}
  if(loading)return <p>Cargando formulario…</p>
  return <section className="panel narrow"><Link to={editar?`/videojuegos/${id}`:'/'}>← Volver</Link><p className="eyebrow">GESTIÓN DEL CATÁLOGO</p><h1>{editar?'Editar videojuego':'Agregar videojuego'}</h1><form className="form" onSubmit={enviar}><label>Nombre<input name="nombre" required maxLength="100" value={form.nombre} onChange={cambiar}/></label><label>Descripción<textarea name="descripcion" required maxLength="2000" rows="4" value={form.descripcion} onChange={cambiar}/></label><label>Género<select name="genero" value={form.genero} onChange={cambiar}>{['accion','aventura','rpg','deportes','estrategia'].map(g=><option key={g} value={g}>{g.toUpperCase()}</option>)}</select></label><fieldset><legend>Plataformas</legend><div className="checks">{opciones.map(p=><label key={p}><input type="checkbox" checked={form.plataformas.includes(p)} onChange={()=>alternar(p)}/>{p}</label>)}</div></fieldset><label>Enlace oficial<input name="link" required type="url" value={form.link} onChange={cambiar} placeholder="https://..."/></label><label>URL de la imagen<input name="imagen" required type="url" value={form.imagen} onChange={cambiar} placeholder="https://..."/></label>{error&&<p className="error" role="alert">{error}</p>}<button className="btn" disabled={busy}>{busy?'Guardando…':editar?'Guardar cambios':'Crear videojuego'}</button></form></section>
}
