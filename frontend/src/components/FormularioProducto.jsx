import CampoFormulario from './CampoFormulario'
import FotoProducto from './FotoProducto'

// Formulario para crear un producto.
// Solo muestra la pantalla: los datos y las acciones llegan por props.
function FormularioProducto({
  datos,
  errores,
  vistaPrevia,
  claveFoto,
  alCambiar,
  alCambiarFoto,
  alEnviar,
}) {
  return (
    <form className="formulario" onSubmit={alEnviar} noValidate>
      <h2>Crear producto</h2>

      <div className="campo">
        <label htmlFor="foto">
          Foto del producto
          <span className="marca-obligatorio" aria-hidden="true"> *</span>
        </label>
        <input
          key={claveFoto}
          id="foto"
          type="file"
          accept="image/jpeg,image/png"
          onChange={alCambiarFoto}
          aria-required="true"
          aria-invalid={errores.foto ? 'true' : 'false'}
          aria-describedby={errores.foto ? 'ayuda-foto error-foto' : 'ayuda-foto'}
        />
        <span id="ayuda-foto" className="ayuda">
          Formato jpg o png, máximo 2 MB.
        </span>
        {errores.foto && (
          <span id="error-foto" className="error" role="alert">
            {errores.foto}
          </span>
        )}
        {vistaPrevia && (
          <div className="vista-previa">
            <FotoProducto nombre={datos.nombre.trim() || 'producto nuevo'} foto={vistaPrevia} />
          </div>
        )}
      </div>

      <CampoFormulario
        name="nombre"
        etiqueta="Nombre del producto o servicio"
        valor={datos.nombre}
        error={errores.nombre}
        alCambiar={alCambiar}
        type="text"
        maxLength={60}
      />

      <CampoFormulario
        como="textarea"
        name="descripcion"
        etiqueta="Descripción de tu oferta"
        valor={datos.descripcion}
        error={errores.descripcion}
        alCambiar={alCambiar}
        rows={4}
        maxLength={300}
      />

      <button type="submit" className="boton">Crear producto</button>
    </form>
  )
}

export default FormularioProducto