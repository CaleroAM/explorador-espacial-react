import { useState, useCallback } from 'react'
import PanelControl from './components/PanelControl'
import Bitacora from './components/Bitacora'

function App() {
  const [panelEncendido, setPanelEncendido] = useState(true)
  const [log, setLog] = useState([])

  // para ver el ciclo de vida en pantalla y no solo en la consola
  const agregarLog = useCallback((msg) => {
    const hora = new Date().toLocaleTimeString()
    setLog((l) => [`[${hora}] ${msg}`, ...l].slice(0, 12))
  }, [])

  return (
    <main>
      <h1>🚀 El Viaje del Explorador Espacial</h1>

      <section>
        <div className="titulo-seccion">
          <h2>Panel de control</h2>
          <button onClick={() => setPanelEncendido(!panelEncendido)} className={panelEncendido ? 'peligro' : ''}>
            {panelEncendido ? 'Apagar panel' : 'Encender panel'}
          </button>
        </div>
        {panelEncendido ? <PanelControl onLog={agregarLog} /> : <p className="vacio">El panel está apagado.</p>}

        <h3>Ciclo de vida (lo mismo sale en la consola)</h3>
        <ul className="log">
          {log.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
      </section>

      <section>
        <h2>📓 Bitácora de exploración</h2>
        <Bitacora />
      </section>
    </main>
  )
}

export default App
