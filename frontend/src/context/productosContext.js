import { createContext } from 'react'

// Contenedor compartido de los productos del usuario.
// Lo llena ProductosProvider y se lee con el hook useProductos.
export const ProductosContext = createContext(null)