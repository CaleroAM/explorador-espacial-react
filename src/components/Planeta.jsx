import { useEffect } from 'react'

// cada planeta avisa cuando aparece (montaje) y cuando desaparece (desmontaje)
function Planeta({ nombre, onLog }) {
  useEffect(() => {
    console.log(`¡El planeta ${nombre} ha aparecido!`)
    onLog(`🪐 El planeta ${nombre} ha aparecido`)
    return () => {
      console.log(`¡El planeta ${nombre} ha desaparecido!`)
      onLog(`💨 El planeta ${nombre} ha desaparecido`)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <span className="planeta">{nombre}</span>
}

export default Planeta
