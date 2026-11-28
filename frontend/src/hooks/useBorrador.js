import { useState } from 'react'

// Igual que useState, pero guarda el valor en sessionStorage para no perder
// lo escrito al cambiar de pantalla. Se borra al cerrar la pestaña.
export function useBorrador(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = sessionStorage.getItem(clave)
      return guardado ? JSON.parse(guardado) : valorInicial
    } catch {
      return valorInicial
    }
  })

  function actualizar(nuevoValor) {
    setValor(nuevoValor)
    try {
      sessionStorage.setItem(clave, JSON.stringify(nuevoValor))
    } catch {
      // Sin almacenamiento disponible el formulario funciona igual, solo sin borrador
    }
  }

  return [valor, actualizar]
}