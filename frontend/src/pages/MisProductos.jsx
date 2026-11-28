import { useState } from 'react'
import { misProductos } from '../data/misProductos'
import FotoProducto from '../components/FotoProducto'
import { useBorrador } from '../hooks/useBorrador'
import { TIPOS_PERMITIDOS, validarProducto } from '../utils/validaciones'
import FormularioProducto from '../components/FormularioProducto'

function MisProductos() {
  const [productos, setProductos] = useState(misProductos)
  const [datos, setDatos] = useBorrador('borrador-producto', { nombre: '', descripcion: '' })
  const [archivo, setArchivo] = useState(null)
  const [vistaPrevia, setVistaPrevia] = useState('')
  const [claveFoto, setClaveFoto] = useState(0)
  const [errores, setErrores] = useState({})
  const [aviso, setAviso] = useState('')

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  function cambiarFoto(e) {
    const elegido = e.target.files[0] || null
    setArchivo(elegido)

    // Vista previa solo si es una imagen del tipo permitido
    if (elegido && TIPOS_PERMITIDOS.includes(elegido.type)) {
      setVistaPrevia(URL.createObjectURL(elegido))
    } else {
      setVistaPrevia('')
    }
  }

  

  function crear(e) {
    e.preventDefault()
    setAviso('')
    const nuevos = validarProducto(datos, archivo)
    setErrores(nuevos)

    // Sin errores: agrega el producto al principio de la lista (aún sin publicar)
    if (Object.keys(nuevos).length === 0) {
      const nuevo = {
        id: Date.now(),
        nombre: datos.nombre.trim(),
        descripcion: datos.descripcion.trim(),
        foto: vistaPrevia,
        publicado: false,
      }
      setProductos([nuevo, ...productos])
      setDatos({ nombre: '', descripcion: '' })
      setArchivo(null)
      setVistaPrevia('')
      setClaveFoto(claveFoto + 1) // vacía el campo de la foto
      setAviso(`Producto "${nuevo.nombre}" creado. Todavía no es público: publícalo cuando quieras.`)
    }
  }

  function publicar(id) {
    const producto = productos.find((p) => p.id === id)
    setProductos(productos.map((p) => (p.id === id ? { ...p, publicado: true } : p)))
    setAviso(`"${producto.nombre}" ya está publicado.`)
  }

  return (
    <section>
      <h1>Mis productos</h1>
      <p>Crea tus productos y publícalos cuando quieras ofrecerlos en trueque.</p>

      <FormularioProducto
  datos={datos}
  errores={errores}
  vistaPrevia={vistaPrevia}
  claveFoto={claveFoto}
  alCambiar={cambiar}
  alCambiarFoto={cambiarFoto}
  alEnviar={crear}
/>

      {aviso && (
        <p className="exito" role="status">
          {aviso}
        </p>
      )}

      <h2>Tus productos</h2>
      {productos.length === 0 ? (
        <p>Todavía no tienes productos. Crea el primero con el formulario.</p>
      ) : (
        <ul className="lista-productos">
          {productos.map((p) => (
            <li key={p.id} className="producto-item">
              <div className="producto-datos">
                <div className="miniatura">
                  <FotoProducto nombre={p.nombre} foto={p.foto} />
                </div>
                <div>
                  <h3>{p.nombre}</h3>
                  <p>{p.descripcion}</p>
                </div>
              </div>
              {p.publicado ? (
                <span className="insignia">Publicado</span>
              ) : (
                <button
                  type="button"
                  className="boton"
                  onClick={() => publicar(p.id)}
                  aria-label={`Publicar ${p.nombre}`}
                >
                  Publicar
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default MisProductos