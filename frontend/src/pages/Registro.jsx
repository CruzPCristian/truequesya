import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CampoFormulario from '../components/CampoFormulario'
import { useFormulario } from '../hooks/useFormulario'
import { validarRegistro } from '../utils/validaciones'

const valoresIniciales = {
  nombre: '',
  apellido: '',
  correo: '',
  documento: '',
  telefono: '',
  contrasena: '',
}

// Cada campo del formulario: lo que se muestra y cómo se comporta
const campos = [
  { name: 'nombre', etiqueta: 'Nombre', type: 'text', autoComplete: 'given-name', maxLength: 50 },
  { name: 'apellido', etiqueta: 'Apellido', type: 'text', autoComplete: 'family-name', maxLength: 50 },
  { name: 'correo', etiqueta: 'Correo electrónico', type: 'email', autoComplete: 'email' },
  { name: 'documento', etiqueta: 'Documento', type: 'text', inputMode: 'numeric', maxLength: 10 },
  { name: 'telefono', etiqueta: 'Teléfono', type: 'tel', inputMode: 'numeric', autoComplete: 'tel', maxLength: 10 },
  { name: 'contrasena', etiqueta: 'Contraseña', type: 'password', autoComplete: 'new-password' },
]

function Registro() {
  const navigate = useNavigate()
  const [exito, setExito] = useState(false)
  const { datos, errores, enviando, cambiar, enviar, esperar } = useFormulario(
    valoresIniciales,
    validarRegistro,
  )

  // Muestra la confirmación un momento y luego lleva al inicio de sesión
  function registrar(e) {
    enviar(e, () => {
      setExito(true)
      esperar(() => navigate('/'), 1500)
    })
  }

  return (
    <div className="pagina-form">
      <div className="tarjeta">
        <h1>Crear cuenta</h1>
        <p>Los campos con <span className="marca-obligatorio">*</span> son obligatorios.</p>
        <form onSubmit={registrar} noValidate>
          {campos.map(({ name, etiqueta, ...atributos }) => (
            <CampoFormulario
              key={name}
              name={name}
              etiqueta={etiqueta}
              valor={datos[name]}
              error={errores[name]}
              alCambiar={cambiar}
              {...atributos}
            />
          ))}

          <button type="submit" className="boton" disabled={enviando}>
            {enviando ? 'Registrando...' : 'Registrarme'}
          </button>
        </form>

        {exito && (
          <p className="exito" role="status">
            Cuenta creada con éxito. Te llevamos al inicio de sesión...
          </p>
        )}

        <p className="enlace-secundario">
          ¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link>
        </p>
      </div>
    </div>
  )
}

export default Registro