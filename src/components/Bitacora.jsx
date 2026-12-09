import { useState, useEffect, useRef } from 'react'

// Reto final: bitácora con localStorage, editar y eliminar
function Bitacora() {
  const [planetas, setPlanetas] = useState(() => JSON.parse(localStorage.getItem('planetas')) || [])
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [imagen, setImagen] = useState(null)
  const [editando, setEditando] = useState(null)
  const [seleccionado, setSeleccionado] = useState(null)
  const inputImagenRef = useRef(null)
  const inputNombreRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('planetas', JSON.stringify(planetas))
  }, [planetas])

  // convierto la imagen a base64 para que sí se guarde en localStorage
  const leerImagen = (archivo) => {
    if (!archivo) return setImagen(null)
    const lector = new FileReader()
    lector.onload = () => setImagen(lector.result)
    lector.readAsDataURL(archivo)
  }

  const limpiar = () => {
    setNombre('')
    setDescripcion('')
    setImagen(null)
    setEditando(null)
    if (inputImagenRef.current) inputImagenRef.current.value = ''
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!nombre.trim() || !descripcion.trim()) return
    if (editando) {
      setPlanetas(planetas.map((p) =>
        p.id === editando ? { ...p, nombre, descripcion, imagen: imagen ?? p.imagen } : p
      ))
    } else {
      setPlanetas([...planetas, { id: Date.now(), nombre, descripcion, imagen }])
    }
    limpiar()
  }

  const editar = (p) => {
    setEditando(p.id)
    setNombre(p.nombre)
    setDescripcion(p.descripcion)
    setImagen(null)
    inputNombreRef.current.focus()
  }

  const eliminar = (id) => {
    setPlanetas(planetas.filter((p) => p.id !== id))
    if (seleccionado === id) setSeleccionado(null)
    if (editando === id) limpiar()
  }

  return (
    <div className="bitacora">
      <form onSubmit={handleSubmit}>
        <input ref={inputNombreRef} type="text" placeholder="Nombre del planeta" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        <textarea placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required />
        <input type="file" accept="image/*" ref={inputImagenRef} onChange={(e) => leerImagen(e.target.files[0])} />
        <div className="acciones">
          <button type="submit">{editando ? 'Guardar cambios' : 'Registrar planeta'}</button>
          {editando && <button type="button" className="secundario" onClick={limpiar}>Cancelar</button>}
        </div>
      </form>

      <h3>Planetas registrados ({planetas.length})</h3>
      {planetas.length === 0 && <p className="vacio">Aún no registras planetas.</p>}
      <ul>
        {planetas.map((p) => (
          <li key={p.id}>
            <div className="fila">
              <button className="link" onClick={() => setSeleccionado(seleccionado === p.id ? null : p.id)}>
                {seleccionado === p.id ? '▾' : '▸'} {p.nombre}
              </button>
              <span>
                <button className="secundario" onClick={() => editar(p)}>Editar</button>
                <button className="peligro" onClick={() => eliminar(p.id)}>Eliminar</button>
              </span>
            </div>
            {seleccionado === p.id && (
              <div className="detalle">
                <p>{p.descripcion}</p>
                {p.imagen && <img src={p.imagen} alt={p.nombre} />}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Bitacora
