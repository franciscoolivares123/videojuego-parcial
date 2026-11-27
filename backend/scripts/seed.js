import { readFile } from 'node:fs/promises'
import { client, db } from '../config/database.js'
import { validarVideojuego } from '../utils/validation.js'

try {
    await client.connect()
    const juegos = JSON.parse(await readFile(new URL('../data/videojuegos.json', import.meta.url), 'utf8'))
    let agregados = 0
    for (const datos of juegos) {
        const juego = validarVideojuego(datos)
        const resultado = await db.collection('videojuegos').updateOne(
            { nombre: juego.nombre },
            { $setOnInsert: { ...juego, eliminado: false } },
            { upsert: true }
        )
        agregados += resultado.upsertedCount
    }
    console.log(`Carga finalizada: ${agregados} videojuegos nuevos.`)
} catch {
    console.error('No se pudo cargar el catálogo. Revisá .env, la conexión y data/videojuegos.json.')
    process.exitCode = 1
} finally {
    await client.close()
}
