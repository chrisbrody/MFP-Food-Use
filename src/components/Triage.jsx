function Triage({ vegetable, onPass, onFail, onBack }) {
  const { images, triage, name } = vegetable

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        &larr; Back
      </button>

      <h1>Quick Check</h1>

      <div className="card">
        <h2>{triage.question}</h2>

        <p style={{ marginBottom: '12px', color: '#6b7280' }}>
          Tap the image that matches your {name.toLowerCase()}:
        </p>

        <div className="triage-images">
          <div className="triage-compare" onClick={onPass}>
            <img
              src={images.healthy}
              alt={`Healthy ${name.toLowerCase()}`}
            />
            <span className="triage-label triage-ok">Mine look like this</span>
          </div>
          <div className="triage-compare" onClick={onFail}>
            <img
              src={images.spoiled}
              alt={`Spoiled ${name.toLowerCase()}`}
            />
            <span className="triage-label triage-bad">Mine look like this</span>
          </div>
        </div>

        <p className="info">
          {triage.hint}
        </p>
      </div>
    </div>
  )
}

export default Triage
