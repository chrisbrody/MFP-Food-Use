function Tools({ tools, onUpdate, onNext, onBack }) {
  const toggleTool = (tool) => {
    onUpdate({ ...tools, [tool]: !tools[tool] })
  }

  const toolsList = [
    { key: 'stove', label: 'Stove or hot plate' },
    { key: 'pot', label: 'One pot' },
    { key: 'knife', label: 'Knife (any condition)' },
    { key: 'fridge', label: 'Fridge' },
    { key: 'freezer', label: 'Freezer (any size)' },
  ]

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        &larr; Back
      </button>

      <h1>What's in your kitchen right now?</h1>

      <p>Check everything you have available:</p>

      <div className="checkbox-group">
        {toolsList.map(({ key, label }) => (
          <label key={key} className="checkbox-item">
            <input
              type="checkbox"
              checked={tools[key]}
              onChange={() => toggleTool(key)}
            />
            {label}
          </label>
        ))}
      </div>

      <div style={{ marginTop: '24px' }}>
        <button className="btn btn-primary" onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  )
}

export default Tools
