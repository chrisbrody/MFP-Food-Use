import { useState, useRef } from 'react'
import { getRecommendation } from '../data/vegetables'

function Result({ vegetable, userData, onReset }) {
  const [completed, setCompleted] = useState(false)
  const successRef = useRef(null)

  const handleComplete = () => {
    setCompleted(true)
    // Scroll to success section after state updates
    setTimeout(() => {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  if (!userData.passedTriage) {
    return (
      <div className="discard-screen">
        <div className="discard-banner">
          <span className="discard-icon">&#10005;</span>
          <h1>Discard These {vegetable.name}</h1>
        </div>

        <div className="card discard-card">
          <p>
            Spoiled {vegetable.name.toLowerCase()} should <strong>not be eaten</strong>.
          </p>
          <p>
            This is the safe choice. Don't try to save them.
          </p>
        </div>

        <div className="reassurance">
          <p>Sometimes food spoils before we can get to it. That's life, not failure. You made the safe call.</p>
        </div>

        <button className="btn btn-primary" onClick={onReset}>
          Start Over
        </button>
      </div>
    )
  }

  const recommendation = getRecommendation(vegetable, userData.tools, userData.time)

  return (
    <div>
      <h1>{recommendation.title}</h1>

      <div className="card">
        <h2>What you'll get:</h2>
        <p>{recommendation.outcome}</p>
      </div>

      <div className="card">
        <h2>Steps:</h2>
        <ol>
          {recommendation.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      {recommendation.notes && (
        <div className="info">
          <strong>Note:</strong> {recommendation.notes}
        </div>
      )}

      <div className="warning">
        <strong>Don't do this:</strong>
        <ul style={{ marginTop: '8px', marginBottom: 0 }}>
          {vegetable.warnings.map((warning, i) => (
            <li key={i}>{warning}</li>
          ))}
        </ul>
      </div>

      {!completed ? (
        <div className="completion-box">
          <button
            className="btn btn-success"
            onClick={handleComplete}
          >
            {recommendation.storage === 'plate'
              ? "Click here when you've finished cooking"
              : `Click here when it's stored in the ${recommendation.storage}`}
          </button>
        </div>
      ) : (
        <div className="success-screen" ref={successRef}>
          <div className="confetti-container">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'][i % 5],
                }}
              />
            ))}
          </div>

          <div className="success-message">
            <h2>Nice work!</h2>
            <p>You just saved food from going to waste.</p>
          </div>

          {recommendation.usageIdeas && (
            <div className="card usage-ideas">
              <h2>Now what can I make?</h2>
              <p style={{ color: '#6b7280', marginBottom: '12px' }}>
                {recommendation.storage === 'plate'
                  ? `Here's how to serve your ${vegetable.name.toLowerCase()}:`
                  : `Here are some ideas for your ${recommendation.storage === 'freezer' ? 'frozen' : 'fresh'} ${vegetable.name.toLowerCase()}:`}
              </p>
              <ul>
                {recommendation.usageIdeas.map((idea, i) => (
                  <li key={i}>
                    <strong>{idea.name}</strong>
                    <br />
                    <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>{idea.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button className="btn btn-primary" onClick={onReset}>
            Start Over
          </button>
        </div>
      )}
    </div>
  )
}

export default Result
