import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((previous) => previous + 1)
  const decrement = () => setCount((previous) => Math.max(0, previous - 1))
  const reset = () => setCount(0)

  return (
    <main className="counter-wrapper">
      <section className="counter-card">
        <h1>Counter App</h1>
        <p className="count-label">Current Count</p>
        <p className="count-value">{count}</p>

        <div className="button-group">
          <button type="button" onClick={increment}>
            Increment
          </button>
          <button type="button" onClick={decrement}>
            Decrement
          </button>
          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>

        {count === 0 && <p className="limit-message">Minimum limit reached</p>}
      </section>
    </main>
  )
}

export default App
