import { useState } from 'react'
import Paragraph from './components/para' // Cambia el nombre aquí
import Form from './components/form'
import './App.css'


function App() {
  const [input, setInput] = useState('')
  const [foundIndex, setFoundIndex] = useState<number | null>(null)
  const [PARAGRAPH, setParagraph]=useState(``)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parrafobajo = PARAGRAPH.toLowerCase().split(' ').sort()
    const inputLower = input.toLowerCase().trim()
    let low = 0
    let high = parrafobajo.length - 1
    let index = -1
    
    while (low <= high) {
      const mid = Math.floor((low + high) / 2)
      if (parrafobajo[mid] === inputLower) {
        index = mid
        break
      } else if (parrafobajo[mid] < inputLower) {
        low = mid + 1
      } else {
        high = mid - 1
      }
    }

    setFoundIndex(index)
    console.log(parrafobajo)
  }

  return (
    <>
      <Form handleSubmit={handleSubmit} setInput={setInput} input={input} />
      <Paragraph PARAGRAPH={setParagraph} input={input} foundIndex={foundIndex} /> 
    </>
  )
}

export default App