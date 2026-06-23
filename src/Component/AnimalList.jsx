import AnimalCard from './AnimalCard'
import animals from './data'

export default function AnimalList() {
  const showAdditionalData = (additional) => {
    const alertInformation = Object.entries(additional)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n')

    alert(alertInformation)
  }

  return (
    <article className="exercise-card exercise-card-wide">
      <h2>Validation in Component</h2>
      <div className="animal-grid">
        {animals.map((animal) => (
          <AnimalCard
            key={animal.name}
            {...animal}
            showAdditional={showAdditionalData}
          />
        ))}
      </div>
    </article>
  )
}
