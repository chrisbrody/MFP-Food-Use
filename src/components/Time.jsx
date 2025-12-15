function Time({ tools, onSelect, onBack }) {
  const hasFreezer = tools.freezer
  const hasFridge = tools.fridge
  const hasStove = tools.stove && tools.pot

  // Build descriptions based on what they actually have
  const getDesc = (minutes) => {
    if (minutes === 15) {
      if (hasFridge) return 'Store in fridge for later'
      return 'Quick prep to use today'
    }
    if (minutes === 30) {
      if (hasFreezer) return 'Prep and freeze for later'
      if (hasFridge) return 'Store in fridge for later'
      return 'Prep to use today'
    }
    if (minutes === 60) {
      if (hasFreezer && hasStove) return 'Blanch and freeze (best quality)'
      if (hasFreezer) return 'Prep and freeze for later'
      if (hasFridge) return 'Store in fridge for later'
      return 'Cook and use today'
    }
    return ''
  }

  const options = [
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 60, label: '60 minutes' },
  ]

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        &larr; Back
      </button>

      <h1>How much time do you have right now?</h1>

      <p>Pick the smallest honest number:</p>

      {options.map(({ value, label }) => (
        <button
          key={value}
          className="btn btn-secondary"
          onClick={() => onSelect(value)}
        >
          <strong>{label}</strong>
          <br />
          <small style={{ color: '#6b7280' }}>{getDesc(value)}</small>
        </button>
      ))}
    </div>
  )
}

export default Time
