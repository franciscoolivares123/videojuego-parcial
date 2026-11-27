const BASE = '/api'
export async function api(ruta, { token, ...opciones } = {}) {
  let respuesta
  try {
    respuesta = await fetch(BASE + ruta, {
      ...opciones,
      headers: { ...(opciones.body ? {'Content-Type':'application/json'} : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}), ...opciones.headers }
    })
  } catch { throw new Error('No se pudo conectar con el servidor. Verificá que el backend esté iniciado.') }
  const datos = respuesta.status === 204 ? null : await respuesta.json().catch(() => null)
  if (!respuesta.ok) throw new Error(datos?.mensaje || `Error HTTP ${respuesta.status}`)
  return datos
}
export const juegosApi = {
  listar: ({ genero = '', plataforma = '' } = {}) => {
    const query = new URLSearchParams()
    if (genero) query.set('genero', genero)
    if (plataforma) query.set('plataforma', plataforma)
    return api(`/videojuegos${query.size ? `?${query}` : ''}`)
  },
  obtener: id => api(`/videojuegos/${id}`),
  crear: (datos,token) => api('/videojuegos',{ method:'POST', body:JSON.stringify(datos),token }),
  editar: (id,datos,token) => api(`/videojuegos/${id}`,{ method:'PUT', body:JSON.stringify(datos),token }),
  eliminar: (id,token) => api(`/videojuegos/${id}`,{ method:'DELETE',token })
}
export const jugadoresApi = {
  listar: () => api('/jugadores'),
  obtener: id => api(`/jugadores/${id}`),
  crear: (datos,token) => api('/jugadores',{ method:'POST',body:JSON.stringify(datos),token }),
  editar: (id,datos,token) => api(`/jugadores/${id}`,{ method:'PUT',body:JSON.stringify(datos),token }),
  eliminar: (id,token) => api(`/jugadores/${id}`,{ method:'DELETE',token })
}
