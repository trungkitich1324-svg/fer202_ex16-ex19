import { useState } from 'react'

export default function SnapshotDemo() {
  const [count, setCount] = useState(0)
  const [snapshot, setSnapshot] = useState(null)

  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleSnapshot = () => {
    setSnapshot(count)
  }

  const handleRestore = () => {
    if (snapshot !== null) {
      setCount(snapshot)
    }
  }

  return (
    <article className="exercise-card">
      <h2>State as a Snapshot Demo</h2>
      <p className="counter-value">Count: {count}</p>
      <p className="snapshot-value">
        Snapshot: {snapshot === null ? 'No snapshot yet' : snapshot}
      </p>
      <div className="button-row">
        <button type="button" onClick={handleIncrement}>
          Increment
        </button>
        <button type="button" onClick={handleSnapshot}>
          Take Snapshot
        </button>
        <button type="button" onClick={handleRestore}>
          Restore Snapshot
        </button>
      </div>
    </article>
  )
}
