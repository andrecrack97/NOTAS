import React from 'react'
import NoteGame from './components/NoteGame'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🎵 NoteGuessr</h1>
        <p>Reconoce las notas musicales en el pentagrama</p>
      </header>
      <NoteGame />
    </div>
  )
}

export default App

