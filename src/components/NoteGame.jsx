import React, { useState, useEffect } from 'react'
import './NoteGame.css'

// Mapeo de nombres de notas a nombres de archivos
// Clave de sol: Do4, Re4, Mi4, Fa4, Sol4, La4, Si4, Do5, Re5, Mi5, Fa5, Sol5, La5
// Clave de fa: Mi2, Fa2, Sol2, La2, Si2, Do3, Re3, Mi3, Fa3, Sol3, La3, Si3
const NOTES = [
  // Clave de sol
  { name: 'Do4', file: 'do4.png', clef: 'sol' },
  { name: 'Re4', file: 're4.png', clef: 'sol' },
  { name: 'Mi4', file: 'mi4.png', clef: 'sol' },
  { name: 'Fa4', file: 'fa4.png', clef: 'sol' },
  { name: 'Sol4', file: 'sol4.png', clef: 'sol' },
  { name: 'La4', file: 'la4.png', clef: 'sol' },
  { name: 'Si4', file: 'si4.png', clef: 'sol' },
  { name: 'Do5', file: 'do5.png', clef: 'sol' },
  { name: 'Re5', file: 're5.png', clef: 'sol' },
  { name: 'Mi5', file: 'mi5.png', clef: 'sol' },
  { name: 'Fa5', file: 'fa5.png', clef: 'sol' },
  { name: 'Sol5', file: 'sol5.png', clef: 'sol' },
  { name: 'La5', file: 'la5.png', clef: 'sol' },
  // Clave de fa
  { name: 'Mi2', file: 'mi2.png', clef: 'fa' },
  { name: 'Fa2', file: 'fa2.png', clef: 'fa' },
  { name: 'Sol2', file: 'sol2.png', clef: 'fa' },
  { name: 'La2', file: 'la2.png', clef: 'fa' },
  { name: 'Si2', file: 'si2.png', clef: 'fa' },
  { name: 'Do3', file: 'do3.png', clef: 'fa' },
  { name: 'Re3', file: 're3.png', clef: 'fa' },
  { name: 'Mi3', file: 'mi3.png', clef: 'fa' },
  { name: 'Fa3', file: 'fa3.png', clef: 'fa' },
  { name: 'Sol3', file: 'sol3.png', clef: 'fa' },
  { name: 'La3', file: 'la3.png', clef: 'fa' },
  { name: 'Si3', file: 'si3.png', clef: 'fa' },
]

// Opciones de respuesta (solo las 7 notas básicas, sin octava)
const ANSWER_OPTIONS = [
  'Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si',
]

function NoteGame() {
  const [currentNote, setCurrentNote] = useState(null)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [message, setMessage] = useState('')
  const [isCorrect, setIsCorrect] = useState(null)
  const [score, setScore] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [imageError, setImageError] = useState(false)

  // Cargar una nota aleatoria
  const loadRandomNote = () => {
    const randomIndex = Math.floor(Math.random() * NOTES.length)
    const note = NOTES[randomIndex]
    setCurrentNote(note)
    setSelectedAnswer(null)
    setMessage('')
    setIsCorrect(null)
    setImageError(false)
  }

  // Cargar una nota al iniciar
  useEffect(() => {
    loadRandomNote()
  }, [])

  // Extraer solo el nombre de la nota (sin el número de octava)
  const getNoteNameOnly = (fullNoteName) => {
    // Elimina el último carácter si es un número, o los últimos dos si es un número de dos dígitos
    return fullNoteName.replace(/\d+$/, '').trim()
  }

  // Manejar la selección de respuesta
  const handleAnswer = (noteName) => {
    if (selectedAnswer !== null) return // Ya se respondió

    setSelectedAnswer(noteName)
    setAttempts(prev => prev + 1)

    // Comparar solo el nombre de la nota (sin la octava)
    // noteName ya viene sin octava (Do, Re, Mi, etc.)
    const selectedNoteName = noteName
    const currentNoteName = getNoteNameOnly(currentNote.name)

    if (selectedNoteName === currentNoteName) {
      setIsCorrect(true)
      setMessage('¡Correcto! 🎉')
      setScore(prev => prev + 1)
      
      // Cargar nueva nota después de 1.5 segundos
      setTimeout(() => {
        loadRandomNote()
      }, 1500)
    } else {
      setIsCorrect(false)
      const correctNoteName = getNoteNameOnly(currentNote.name)
      setMessage(`Incorrecto. La respuesta correcta es ${correctNoteName}. Intenta de nuevo.`)
    }
  }

  // Función para reintentar (solo si la respuesta fue incorrecta)
  const handleRetry = () => {
    loadRandomNote()
  }

  // Obtener la ruta de la imagen
  const getImagePath = () => {
    if (!currentNote) return ''
    // Las imágenes están en public/notes/ (Vite sirve public desde la raíz)
    return `/notes/${currentNote.file}`
  }

  const imagePath = getImagePath()

  return (
    <div className="note-game">
      <div className="score-board">
        <div className="score-item">
          <span className="score-label">Puntuación:</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Intentos:</span>
          <span className="score-value">{attempts}</span>
        </div>
      </div>

      <div className="note-display">
        <h2>¿Qué nota es esta?</h2>
        {currentNote && (
          <p className="clef-indicator">
            Clave de {currentNote.clef === 'sol' ? 'Sol' : 'Fa'}
          </p>
        )}
        <div className="note-image-container">
          {imagePath && !imageError ? (
            <img 
              src={imagePath} 
              alt="Nota musical" 
              className="note-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="note-placeholder">
              <p>Imagen: {currentNote?.file}</p>
              <p className="placeholder-hint">
                Coloca las imágenes de las notas en /public/notes/ o /assets/notes/
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="message-container">
        {message && (
          <div className={`message ${isCorrect ? 'message-success' : 'message-error'}`}>
            {message}
          </div>
        )}
      </div>

      <div className="answer-buttons">
        {ANSWER_OPTIONS.map((noteName) => {
          // noteName ya viene sin octava (Do, Re, Mi, etc.)
          const currentNoteNameOnly = currentNote ? getNoteNameOnly(currentNote.name) : ''
          const isSelected = selectedAnswer === noteName
          const isCorrectAnswer = selectedAnswer !== null && noteName === currentNoteNameOnly
          
          return (
            <button
              key={noteName}
              onClick={() => handleAnswer(noteName)}
              disabled={selectedAnswer !== null}
              className={`answer-button ${
                isSelected
                  ? isCorrect
                    ? 'correct'
                    : 'incorrect'
                  : ''
              } ${isCorrectAnswer ? 'correct-answer' : ''}`}
            >
              {noteName}
            </button>
          )
        })}
      </div>

      {isCorrect === false && (
        <button onClick={handleRetry} className="retry-button">
          Intentar con otra nota
        </button>
      )}
    </div>
  )
}

export default NoteGame

