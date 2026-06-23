import PropTypes from 'prop-types'

export default function AnimalCard({
  additional = AnimalCard.defaultProps.additional,
  diet,
  name,
  scientificName,
  showAdditional,
  size,
}) {
  return (
    <article className="animal-card">
      <div>
        <h3>{name}</h3>
        <p className="scientific-name">{scientificName}</p>
      </div>
      <dl>
        <div>
          <dt>Size</dt>
          <dd>{size} kg</dd>
        </div>
        <div>
          <dt>Diet</dt>
          <dd>{diet.join(', ')}</dd>
        </div>
      </dl>
      <button type="button" onClick={() => showAdditional(additional)}>
        More Info
      </button>
    </article>
  )
}

AnimalCard.propTypes = {
  additional: PropTypes.shape({
    link: PropTypes.string,
    notes: PropTypes.string,
  }),
  diet: PropTypes.arrayOf(PropTypes.string).isRequired,
  name: PropTypes.string.isRequired,
  scientificName: PropTypes.string.isRequired,
  showAdditional: PropTypes.func.isRequired,
  size: PropTypes.number.isRequired,
}

AnimalCard.defaultProps = {
  additional: {
    notes: 'No Additional Information',
  },
}
