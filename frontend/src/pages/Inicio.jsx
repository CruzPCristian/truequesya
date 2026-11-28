import { Link, useNavigate } from 'react-router-dom'
import CampoFormulario from '../components/CampoFormulario'
import { useFormulario } from '../hooks/useFormulario'
import { validarInicio } from '../utils/validaciones'

const valoresIniciales = { correo: '', contrasena: '' }

const campos = [
  { name: 'correo', etiqueta: 'Correo electrónico', type: 'email', autoComplete: 'email' },
  { name: 'contrasena', etiqueta: 'Contraseña', type: 'password', autoComplete: 'current-password' },
]

function Inicio() {
  const navigate = useNavigate()
  const { datos, errores, enviando, cambiar, enviar } = useFormulario(valoresIniciales, validarInicio)

  // Sin errores: pasa a Bienvenida (aún no hay conexión con servicios)
  function iniciarSesion(e) {
    enviar(e, () => navigate('/inicio'))
  }

  return (
    <div className="pagina-form">
      <div className="tarjeta">
        <h1>TruequesYa</h1>
        <form onSubmit={iniciarSesion} noValidate>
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
            {enviando ? 'Ingresando...' : 'Continuar'}
          </button>
        </form>

        <p className="enlace-secundario">
          ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
        </p>
      </div>
    </div>
  )
}

export default Inicio