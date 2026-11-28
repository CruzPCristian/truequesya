import CampoFormulario from './CampoFormulario'

// Formulario para ofertar por una publicación.
// Solo muestra la pantalla: los datos y las acciones llegan por props.
function FormularioOferta({
  datos,
  errores,
  productos,
  enviando,
  enviado,
  alCambiar,
  alEnviar,
}) {
  return (
    <form className="formulario" onSubmit={alEnviar} noValidate>
      <h2>Hacer una oferta</h2>

      <CampoFormulario
        como="select"
        name="producto"
        etiqueta="Producto que ofreces"
        valor={datos.producto}
        error={errores.producto}
        alCambiar={alCambiar}
      >
        <option value="">Selecciona un producto</option>
        {productos.map((p) => (
          <option key={p.id} value={p.id}>
            {p.nombre}
          </option>
        ))}
      </CampoFormulario>

      <CampoFormulario
        name="cantidad"
        etiqueta="Cantidad"
        type="number"
        min="1"
        max="99"
        valor={datos.cantidad}
        error={errores.cantidad}
        alCambiar={alCambiar}
      />

      <CampoFormulario
        como="textarea"
        name="mensaje"
        etiqueta="Mensaje"
        rows={4}
        maxLength={300}
        valor={datos.mensaje}
        error={errores.mensaje}
        alCambiar={alCambiar}
      />

      <button type="submit" className="boton" disabled={enviando}>
        {enviando ? 'Enviando...' : 'Ofertar'}
      </button>

      {enviado && (
        <p className="exito" role="status">
          Tu oferta fue enviada. El dueño de la publicación recibirá un aviso.
        </p>
      )}
    </form>
  )
}

export default FormularioOferta