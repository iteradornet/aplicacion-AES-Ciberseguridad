import { useState } from 'react'
import './App.css'

function App() {
  const [textoEntrada, setTextoEntrada] = useState('')
  const [resultado, setResultado] = useState('')
  const [clave, setClave] = useState(null)
  const [iv, setIv] = useState(null)
  const [textoCifrado, setTextoCifrado] = useState(null)

  // Función para generar clave AES y vector de inicialización (IV)
  const generarClave = async () => {
    try {
      // Generar clave AES-GCM de 256 bits
      const claveGenerada = await crypto.subtle.generateKey(
        {
          name: 'AES-GCM',
          length: 256
        },
        true,
        ['encrypt', 'decrypt']
      )

      // Generar IV aleatorio de 12 bytes (recomendado para AES-GCM)
      const ivGenerado = crypto.getRandomValues(new Uint8Array(12))

      setClave(claveGenerada)
      setIv(ivGenerado)

      return { clave: claveGenerada, iv: ivGenerado }
    } catch (error) {
      setResultado(`Error al generar clave: ${error.message}`)
      throw error
    }
  }

  // Función para cifrar texto
  const cifrarTexto = async () => {
    try {
      if (!textoEntrada.trim()) {
        setResultado('Por favor, ingrese un texto para cifrar')
        return
      }

      // Generar nueva clave y IV para cada cifrado
      const { clave: nuevaClave, iv: nuevoIv } = await generarClave()

      // Convertir texto a bytes
      const encoder = new TextEncoder()
      const textoBytes = encoder.encode(textoEntrada)

      // Cifrar el texto
      const textoCifradoBytes = await crypto.subtle.encrypt(
        {
          name: 'AES-GCM',
          iv: nuevoIv
        },
        nuevaClave,
        textoBytes
      )

      // Guardar el texto cifrado para descifrarlo después
      setTextoCifrado(textoCifradoBytes)

      // Convertir a base64 para visualización
      const textoCifradoArray = new Uint8Array(textoCifradoBytes)
      const textoCifradoBase64 = btoa(
        String.fromCharCode.apply(null, textoCifradoArray)
      )

      setResultado(`Texto cifrado: ${textoCifradoBase64}`)
    } catch (error) {
      setResultado(`Error al cifrar: ${error.message}`)
    }
  }

  // Función para descifrar texto
  const descifrarTexto = async () => {
    try {
      if (!textoCifrado) {
        setResultado('Primero debe cifrar un texto')
        return
      }

      if (!clave || !iv) {
        setResultado('No hay clave o IV disponibles')
        return
      }

      // Descifrar el texto usando la clave e IV guardados
      const textoDescifradoBytes = await crypto.subtle.decrypt(
        {
          name: 'AES-GCM',
          iv: iv
        },
        clave,
        textoCifrado
      )

      // Convertir bytes a texto
      const decoder = new TextDecoder()
      const textoDescifrado = decoder.decode(textoDescifradoBytes)

      setResultado(`Texto descifrado: ${textoDescifrado}`)
    } catch (error) {
      setResultado(`Error al descifrar: ${error.message}`)
    }
  }

  return (
    <main className="app-container">
      <h1>Cifrado y Descifrado AES</h1>
      <p className="subtitle">Aplicación de Criptografía usando Web Crypto API</p>

      <section className="input-section">
        <label htmlFor="texto-entrada">
          <strong>Ingrese el texto a cifrar:</strong>
        </label>
        <textarea
          id="texto-entrada"
          value={textoEntrada}
          onChange={(e) => setTextoEntrada(e.target.value)}
          placeholder="Escriba su mensaje aquí..."
          rows="4"
          className="text-input"
        />
      </section>

      <section className="button-section">
        <button
          onClick={cifrarTexto}
          className="btn btn-primary"
        >
          Cifrar
        </button>
        <button
          onClick={descifrarTexto}
          className="btn btn-secondary"
        >
          Descifrar
        </button>
      </section>

      <section className="result-section">
        <h2>Resultado:</h2>
        <div id="resultado-container" className="result-container">
          {resultado ? (
            <p className="result-text">{resultado}</p>
          ) : (
            <p className="placeholder-text">
              Los resultados aparecerán aquí...
            </p>
          )}
        </div>
      </section>

      <section className="info-section">
        <h3>Información técnica:</h3>
        <ul>
          <li><strong>Algoritmo:</strong> AES-GCM (Advanced Encryption Standard - Galois/Counter Mode)</li>
          <li><strong>Longitud de clave:</strong> 256 bits</li>
          <li><strong>Vector de inicialización (IV):</strong> 12 bytes</li>
          <li><strong>API utilizada:</strong> Web Crypto API (crypto.subtle)</li>
        </ul>
      </section>
    </main>
  )
}

export default App
