import { useContext } from 'react'
import { ProductosContext } from '../context/productosContext'

// Permite a cualquier pantalla leer y cambiar los productos compartidos.
export function useProductos() {
  const contexto = useContext(ProductosContext)
  if (!contexto) {
    throw new Error('useProductos debe usarse dentro de ProductosProvider')
  }
  return contexto
}