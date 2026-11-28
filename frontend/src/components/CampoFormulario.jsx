// Campo genérico de formulario: etiqueta + input + mensaje de error.
// No conoce reglas del proyecto; todo le llega por props.
function CampoFormulario({
  name,
  etiqueta,
  valor,
  error,
  alCambiar,
  obligatorio = true,
  ...atributosInput
}) {
  return (
    <div className="campo">
      <label htmlFor={name}>
        {etiqueta}
        {obligatorio && <span className="marca-obligatorio" aria-hidden="true"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        value={valor}
        onChange={alCambiar}
        aria-required={obligatorio}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `error-${name}` : undefined}
        {...atributosInput}
      />
      {error && (
        <span id={`error-${name}`} className="error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export default CampoFormulario