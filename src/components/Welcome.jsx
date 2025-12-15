import { availableVegetables, vegetables } from '../data/vegetables'

function Welcome({ onSelectVegetable }) {
  return (
    <div>
      <h1>St Lawerence County Local Food Preservation Guide</h1>

      <div className="card">
        <p>
          Got unexpected food? This guide helps you figure out what to do with it
          using only what you already have.
        </p>
        <p>
          <strong>No special equipment needed.</strong>
        </p>
      </div>

      <p style={{ marginBottom: '12px', color: '#6b7280' }}>What do you have?</p>

      {availableVegetables.map((id) => (
        <button
          key={id}
          className="btn btn-primary"
          onClick={() => onSelectVegetable(id)}
        >
          I have {vegetables[id].name.toLowerCase()} - help me use them
        </button>
      ))}
    </div>
  )
}

export default Welcome
