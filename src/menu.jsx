import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function menu() {
  const [textoAVoz, setTextoAVoz] = useState('')
  const [vozATexto, setVozATexto] = useState('')

  function cambiartexto(evento) {
    setTextoAVoz(evento.target.value)
  }
  function convertirTextoAVoz() {
    const synth = window.speechSynthesis
    const utterThis = new SpeechSynthesisUtterance(textoAVoz)
    synth.speak(utterThis)
  }
  function resultado(event) {
    setVozATexto(event.results[0][0].transcript)
  }
  function grabarvozATexto() {
    const Recognition = new window.webkitSpeechRecognition()
    Recognition.lang = 'es-ES'
    Recognition.start()
    Recognition.onresult = resultado
  }
    return (
        <>
        <h1>Conversor TTS y STT</h1>
        <br />
        <h3>Conversor de texto a voz</h3>
        <input type="text" id="TextoAVoz" value={textoAVoz} onChange={cambiartexto} />
        <button onClick={convertirTextoAVoz}>Convertir</button>

        <h3>Conversor de voz a texto</h3>
        <button onClick={grabarvozATexto}>Grabar</button>
        { vozATexto }
      </>
    )
}

export default menu

