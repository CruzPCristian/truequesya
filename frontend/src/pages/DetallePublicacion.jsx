import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { publicaciones } from '../data/publicaciones'
import FotoProducto from '../components/FotoProducto'
import FormularioOferta from '../components/FormularioOferta'
import { useFormulario } from '../hooks/useFormulario'
import { useProductos } from '../hooks/useProductos'
import { validarOferta } from '../utils/validaciones'

const valoresIniciales = { producto: '', cantidad: '1', mensaje: '' }

function DetallePublicacion() {
  const { id } = useParams()
  const { productos } = useProductos()
  const publicacion = publicaciones.find((p) => p.id === Number(id))
  const [enviado, setEnviado] = useState(false)
  const { datos, errores, enviando, cambiar, enviar, reiniciar } = useFormulario(
    valoresIniciales,
    validarOferta,
  )

  // Si la dirección tiene un número que no existe
  if (!publicacion) {
    return (
      <section>
        <h1>Publicación no encontrada</h1>
        <p>Esta publicación no existe o ya no está disponible.</p>
        <Link to="/publicaciones">Volver a publicaciones</Link>
      </section>
    )
  }

  const fechaLegible = new Date(publicacion.fecha + 'T00:00:00').toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // Al escribir de nuevo se oculta el aviso de oferta enviada
  function cambiarCampo(e) {
    setEnviado(false)
    cambiar(e)
  }

  // Sin errores: simula el envío (aún no hay conexión con servicios)
  function ofertar(e) {
    setEnviado(false)
    enviar(e, () => {
      setEnviado(true)
      reiniciar()
    })
  }

  return (
    <section>
      <Link to="/publicaciones">← Volver a publicaciones</Link>

      <h1>{publicacion.nombre}</h1>
      <FotoProducto nombre={publicacion.nombre} grande />
      <p>{publicacion.descripcion}</p>
      <p>Ofrece: {publicacion.propietario}</p>
      <p>Publicado el {fechaLegible}</p>

      {productos.length === 0 ? (
        <p>
          Para ofertar necesitas tener al menos un producto.{' '}
          <Link to="/mis-productos">Crea tu primer producto</Link>
        </p>
      ) : (
        <FormularioOferta
          datos={datos}
          errores={errores}
          productos={productos}
          enviando={enviando}
          enviado={enviado}
          alCambiar={cambiarCampo}
          alEnviar={ofertar}
        />
      )}
    </section>
  )
}

export default DetallePublicacion