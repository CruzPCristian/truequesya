// Campo genérico de formulario: etiqueta + control + mensaje de error.
// No conoce reglas del proyecto; todo le llega por props.
// "como" permite usarlo con otro control (textarea, select) y
// "children" lleva las opciones cuando el control es un select.
function CampoFormulario({
  name,
  etiqueta,
  valor,
  error,
  alCambiar,
  obligatorio = true,
  como: Control = 'input',
  children,
  ...atributosControl
}) {
  return (
    <div className="campo">
      <label htmlFor={name}>
        {etiqueta}
        {obligatorio && <span className="marca-obligatorio" aria-hidden="true"> *</span>}
      </label>
      <Control
        id={name}
        name={name}
        value={valor}
        onChange={alCambiar}
        aria-required={obligatorio}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `error-${name}` : undefined}
        {...atributosControl}
      >
        {children}
      </Control>
      {error && (
        <span id={`error-${name}`} className="error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export default CampoFormulario