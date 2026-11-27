export function urlValida(valor) { try { return ['http:','https:'].includes(new URL(valor).protocol) } catch { return false } }
export function validarJuego(form) {
  if (!form.nombre.trim() || !form.descripcion.trim()) return 'Completá el nombre y la descripción.'
  if (!form.plataformas.length) return 'Seleccioná al menos una plataforma.'
  if (!urlValida(form.link) || !urlValida(form.imagen)) return 'Los enlaces deben comenzar con http:// o https://.'
  return ''
}
export function validarJugador(form) {
  if (!form.nombre.trim() || !form.descripcion.trim()) return 'Completá el nombre y la descripción.'
  if (!urlValida(form.foto)) return 'Ingresá una URL de foto válida (http o https).'
  return ''
}
