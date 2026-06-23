import EventHandlingDemo from './Component/EventHandlingDemo'
import RenderAndCommitDemo from './Component/RenderAndCommitDemo'
import SnapshotDemo from './Component/SnapshotDemo'
import AnimalList from './Component/AnimalList'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <section className="exercise-grid" aria-label="React exercise demos">
        <EventHandlingDemo />
        <RenderAndCommitDemo />
        <SnapshotDemo />
        <AnimalList />
      </section>
    </main>
  )
}

export default App
