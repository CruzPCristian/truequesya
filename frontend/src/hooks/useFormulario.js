import { useEffect, useRef, useState } from 'react'

// Lógica común de los formularios: datos, errores y estado "enviando".
export function useFormulario(valoresIniciales, validar) {
  const [datos, setDatos] = useState(valoresIniciales)
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const temporizador = useRef(null)

  // Si el usuario sale de la pantalla, se cancela la espera pendiente
  useEffect(() => () => clearTimeout(temporizador.current), [])

  // Un solo manejador para todos los campos: usa el "name" del input
  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  function esperar(accion, milisegundos) {
    clearTimeout(temporizador.current)
    temporizador.current = setTimeout(accion, milisegundos)
  }
 // Deja el formulario como al inicio, listo para otro envío
function reiniciar() {
  setDatos(valoresIniciales)
  setErrores({})
  setEnviando(false)
} 

  function enviar(e, alExito) {
    e.preventDefault()
    if (enviando) return // evita el doble envío con doble clic

    const nuevos = validar(datos)
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) return

    setEnviando(true)
    // Simula la espera de un servidor, que aún no existe
    esperar(alExito, 800)
  }

  return { datos, errores, enviando, cambiar, enviar, esperar, reiniciar }
}