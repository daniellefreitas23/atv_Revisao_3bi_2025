import { useState } from 'react'

export function App() {
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [r, setR] = useState(0)

  function somar() {
    setR(num1 + num2)
  }

  return (
    <main>
      <div>
        <input type="number" placeholder="Número 1" onChange={(e) => setNum1(e.target.valueAsNumber)} />
        <input type="number" placeholder="Número 2" onChange={(e) => setNum2(e.target.valueAsNumber)} />


        <button onClick={somar}>Somar</button>
      </div>

      <p>Resultado: {r}</p>
    </main>
  )
}

export default App
