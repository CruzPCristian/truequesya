import { useState } from 'react'
import { misProductos } from '../data/misProductos'
import { ProductosContext } from './productosContext'

// Guarda los productos del usuario en un solo lugar para que todas
// las pantallas vean la misma lista.
function ProductosProvider({ children }) {
  const [productos, setProductos] = useState(misProductos)

  function agregarProducto(producto) {
    setProductos((actuales) => [producto, ...actuales])
  }

  function publicarProducto(id) {
    setProductos((actuales) =>
      actuales.map((p) => (p.id === id ? { ...p, publicado: true } : p)),
    )
  }

  return (
    <ProductosContext.Provider value={{ productos, agregarProducto, publicarProducto }}>
      {children}
    </ProductosContext.Provider>
  )
}

export default ProductosProvider