import test from 'node:test'
import assert from 'node:assert/strict'
import { validarJugador, validarVideojuego, validarFiltros } from '../utils/validation.js'
const juego = { nombre:'Portal 2', descripcion:'Videojuego de puzzles', genero:'aventura', plataformas:['PC'],link:'https://example.com',imagen:'https://example.com/portada.jpg' }
test('acepta un videojuego válido', () => assert.equal(validarVideojuego(juego).nombre, 'Portal 2'))
test('rechaza URL javascript', () => assert.throws(() => validarVideojuego({...juego, imagen:'javascript:alert(1)'})))
test('rechaza un género inválido', () => assert.throws(() => validarVideojuego({...juego, genero:'otro'})))
test('acepta jugador válido', () => assert.equal(validarJugador({nombre:'Ana', descripcion:'Jugadora', foto:'https://example.com/a.jpg'}).nombre,'Ana'))
test('rechaza jugador sin descripción', () => assert.throws(() => validarJugador({nombre:'Ana', descripcion:' ', foto:'https://example.com/a.jpg'})))
test('filtra por género y plataforma', () => assert.deepEqual(validarFiltros({genero:'accion',plataforma:'PC'}).genero,'accion'))
