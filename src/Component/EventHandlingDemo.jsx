import { useState } from 'react'

export default function EventHandlingDemo() {
  const [count, setCount] = useState(0)

  const handleButtonClick = () => {
    setCount(count + 1)
  }

  return (
    <article className="exercise-card">
      <h2>Event Handling Demo</h2>
      <p className="counter-value">Count: {count}</p>
      <button type="button" onClick={handleButtonClick}>
        Increase Count
      </button>
    </article>
  )
}
