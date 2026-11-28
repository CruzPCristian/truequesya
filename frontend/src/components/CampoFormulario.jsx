// Campo genérico de formulario: etiqueta + control + mensaje de error.
// No conoce reglas del proyecto; todo le llega por props.
// "como" permite usarlo con otro control, por ejemplo textarea.
function CampoFormulario({
  name,
  etiqueta,
  valor,
  error,
  alCambiar,
  obligatorio = true,
  como: Control = 'input',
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