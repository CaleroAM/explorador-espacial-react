import { useState, useEffect, useMemo } from 'react'
import Planeta from './Planeta'

const PLANETAS = ['Marte', 'Júpiter', 'Saturno', 'Neptuno', 'Venus', 'Kepler-22b', 'Proxima b']

function PanelControl({ onLog }) {
  const [distancia, setDistancia] = useState(0)
  const [combustible, setCombustible] = useState(100)
  const [estadoNave, setEstadoNave] = useState('En órbita')
  const [planetasVisitados, setPlanetasVisitados] = useState([])

  // MONTAJE: arranca el vuelo. DESMONTAJE: se limpia el intervalo
  useEffect(() => {
    console.log('¡El panel de control está listo!')
    onLog('✅ ¡El panel de control está listo!')

    const intervalo = setInterval(() => {
      setCombustible((c) => Math.max(c - 1, 0))
      setDistancia((d) => d + 100)
    }, 1000)

    return () => {
      clearInterval(intervalo)
      console.log('El panel de control se ha apagado.')
      onLog('🔌 El panel de control se ha apagado.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ACTUALIZACIÓN: cada vez que cambia el combustible
  useEffect(() => {
    console.log('¡Combustible actualizado!', combustible)
  }, [combustible])

  // si se acaba el combustible el estado cambia solo
  const estadoActual = combustible === 0 ? 'Sin combustible' : estadoNave

  // el mensaje solo se recalcula cuando cambia el estado de la nave
  const mensajeEstado = useMemo(() => {
    const iconos = { 'En órbita': '🛰️', Aterrizando: '🛬', 'Sin combustible': '⚠️' }
    return `${iconos[estadoActual] || '🚀'} Estado: ${estadoActual}`
  }, [estadoActual])

  const aterrizar = () => {
    const pendientes = PLANETAS.filter((p) => !planetasVisitados.includes(p))
    if (pendientes.length === 0) return
    const planeta = pendientes[Math.floor(Math.random() * pendientes.length)]
    setEstadoNave('Aterrizando')
    setPlanetasVisitados([...planetasVisitados, planeta])
    // después de un rato regresa a órbita
    setTimeout(() => setEstadoNave((e) => (e === 'Aterrizando' ? 'En órbita' : e)), 2000)
  }

  const recargar = () => {
    setCombustible(100)
    setEstadoNave('En órbita')
  }

  return (
    <div className="panel">
      <div className="datos">
        <div><small>Distancia</small><strong>{distancia.toLocaleString()} km</strong></div>
        <div>
          <small>Combustible</small>
          <strong>{combustible}%</strong>
          <div className="barra"><div style={{ width: `${combustible}%` }} /></div>
        </div>
        <div><small>Nave</small><strong>{mensajeEstado}</strong></div>
      </div>

      <div className="acciones">
        <button onClick={aterrizar} disabled={combustible === 0 || planetasVisitados.length === PLANETAS.length}>
          Aterrizar
        </button>
        <button onClick={recargar} className="secundario">Recargar combustible</button>
        <button onClick={() => setPlanetasVisitados([])} className="secundario">Borrar planetas</button>
      </div>

      <h3>Planetas visitados</h3>
      <div className="planetas">
        {planetasVisitados.length === 0 && <span className="vacio">Ninguno todavía</span>}
        {planetasVisitados.map((p) => (
          <Planeta key={p} nombre={p} onLog={onLog} />
        ))}
      </div>
    </div>
  )
}

export default PanelControl
