import { useState } from 'react'
import './App.css'
import MaisCards from './components/MaisCards'

function App() {

  const [cards, setCards] = useState([])

  const buscar = async () => {
      const resposta = await fetch("http://localhost:3000/buscar")
      const data = await resposta.json()
      setCards(data)
  }

  return (
    <>
      <main>
        <h1>Hello World</h1>
        <button onClick={buscar}>Buscar</button>
        <MaisCards cards={cards} />
      </main>
    </>
  )
}

export default App
