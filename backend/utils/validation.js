export const generos = ['accion', 'aventura', 'rpg', 'deportes', 'estrategia']
export const etiquetas = { accion: 'Acción', aventura: 'Aventura', rpg: 'RPG', deportes: 'Deportes', estrategia: 'Estrategia' }
export const plataformas = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch']

export function errorHttp(status, message) {
    const error = new Error(message)
    error.status = status
    return error
}

function texto(valor, campo, max = 2000) {
    if (typeof valor !== 'string' || !valor.trim() || valor.trim().length > max) {
        throw errorHttp(400, `${campo}: ingresá texto de entre 1 y ${max} caracteres.`)
    }
    return valor.trim()
}

function url(valor, campo) {
    const limpio = texto(valor, campo)
    try {
        const parsed = new URL(limpio)
        if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error()
    } catch {
        throw errorHttp(400, `${campo}: usá una URL completa http o https.`)
    }
    return limpio
}

function camposPermitidos(datos, campos) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw errorHttp(400, 'Enviá un objeto con los campos requeridos.')
    if (Object.keys(datos).some(campo => !campos.includes(campo))) throw errorHttp(400, 'Se enviaron campos no permitidos.')
}

export function validarVideojuego(datos) {
    camposPermitidos(datos, ['nombre', 'descripcion', 'genero', 'plataformas', 'link', 'imagen'])
    const nombre = texto(datos.nombre, 'Nombre', 100)
    const descripcion = texto(datos.descripcion, 'Descripción')
    if (!generos.includes(datos.genero)) throw errorHttp(400, 'Elegí un género válido.')
    const lista = typeof datos.plataformas === 'string' ? [datos.plataformas] : datos.plataformas
    if (!Array.isArray(lista) || !lista.length || lista.some(p => !plataformas.includes(p))) {
        throw errorHttp(400, 'Elegí al menos una plataforma válida.')
    }
    return { nombre, descripcion, genero: datos.genero, plataformas: [...new Set(lista)], link: url(datos.link, 'Link'), imagen: url(datos.imagen, 'Imagen') }
}

export function validarJugador(datos) {
    camposPermitidos(datos, ['nombre', 'foto', 'descripcion'])
    return { nombre: texto(datos.nombre, 'Nombre', 100), foto: url(datos.foto, 'Foto'), descripcion: texto(datos.descripcion, 'Descripción') }
}

export function validarFiltros(query) {
    camposPermitidos(query, ['genero', 'plataforma'])
    const filtro = { eliminado: { $ne: true } }
    if (query.genero !== undefined && query.genero !== '') {
        if (!generos.includes(query.genero)) throw errorHttp(400, 'Género de filtro inválido.')
        filtro.genero = query.genero
    }
    if (query.plataforma !== undefined && query.plataforma !== '') {
        if (!plataformas.includes(query.plataforma)) throw errorHttp(400, 'Plataforma de filtro inválida.')
        filtro.plataformas = query.plataforma
    }
    return filtro
}
