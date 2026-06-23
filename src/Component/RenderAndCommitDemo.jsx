import { useState } from 'react'

export default function RenderAndCommitDemo() {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(count + 1)
  }

  return (
    <article className="exercise-card">
      <h2>Render and Commit Demo</h2>
      <p className="counter-value">Count: {count}</p>
      <button type="button" onClick={handleClick}>
        Increment
      </button>
    </article>
  )
}
