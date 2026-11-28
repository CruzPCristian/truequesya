// Reglas de validación de los formularios.
// Viven aquí para que las páginas solo se encarguen de mostrar la pantalla.
const patronCorreo = /^\S+@\S+\.\S+$/

function validarCorreo(correo) {
  if (!correo.trim()) return 'El correo es obligatorio.'
  if (!patronCorreo.test(correo)) return 'Escribe un correo válido, por ejemplo nombre@dominio.com.'
  return undefined
}

function validarContrasena(contrasena) {
  if (!contrasena) return 'La contraseña es obligatoria.'
  if (contrasena.length < 6) return 'La contraseña debe tener al menos 6 caracteres.'
  return undefined
}

function validarTexto(valor, nombreCampo) {
  if (!valor.trim()) return `El ${nombreCampo} es obligatorio.`
  if (valor.trim().length < 2) return `El ${nombreCampo} debe tener al menos 2 caracteres.`
  return undefined
}

function validarDocumento(documento) {
  if (!documento) return 'El documento es obligatorio.'
  if (!/^\d{6,10}$/.test(documento)) return 'El documento debe tener entre 6 y 10 números, sin puntos ni espacios.'
  return undefined
}

function validarTelefono(telefono) {
  if (!telefono) return 'El teléfono es obligatorio.'
  if (!/^\d{10}$/.test(telefono)) return 'El teléfono debe tener exactamente 10 números.'
  return undefined
}

// Deja solo los campos que sí tienen un mensaje de error
function sinVacios(errores) {
  return Object.fromEntries(Object.entries(errores).filter(([, mensaje]) => mensaje))
}

export function validarInicio(datos) {
  return sinVacios({
    correo: validarCorreo(datos.correo),
    contrasena: validarContrasena(datos.contrasena),
  })
}

export function validarRegistro(datos) {
  return sinVacios({
    nombre: validarTexto(datos.nombre, 'nombre'),
    apellido: validarTexto(datos.apellido, 'apellido'),
    correo: validarCorreo(datos.correo),
    documento: validarDocumento(datos.documento),
    telefono: validarTelefono(datos.telefono),
    contrasena: validarContrasena(datos.contrasena),
  })
}

export const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png']
const TAMANO_MAXIMO = 2 * 1024 * 1024 // 2 MB

export function validarProducto(datos, archivo) {
  const errores = {}

  if (!datos.nombre.trim()) errores.nombre = 'El nombre es obligatorio.'
  else if (datos.nombre.trim().length < 3) errores.nombre = 'El nombre debe tener al menos 3 caracteres.'

  if (!datos.descripcion.trim()) errores.descripcion = 'La descripción es obligatoria.'
  else if (datos.descripcion.trim().length < 10) errores.descripcion = 'La descripción debe tener al menos 10 caracteres.'

  if (!archivo) errores.foto = 'La foto es obligatoria.'
  else if (!TIPOS_PERMITIDOS.includes(archivo.type)) errores.foto = 'La foto debe ser jpg o png.'
  else if (archivo.size > TAMANO_MAXIMO) errores.foto = 'La foto pesa más de 2 MB. Elige una más liviana.'

  return errores
}

export function validarOferta(datos) {
  const cantidad = Number(datos.cantidad)
  const errores = {}

  if (!datos.producto) errores.producto = 'Elige el producto que ofreces.'

  if (!datos.cantidad) errores.cantidad = 'La cantidad es obligatoria.'
  else if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 99) {
    errores.cantidad = 'La cantidad debe ser un número entero entre 1 y 99.'
  }

  if (!datos.mensaje.trim()) errores.mensaje = 'El mensaje es obligatorio.'
  else if (datos.mensaje.trim().length < 5) errores.mensaje = 'El mensaje debe tener al menos 5 caracteres.'

  return errores
}