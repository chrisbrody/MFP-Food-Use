import { useState } from 'react'
import Welcome from './components/Welcome'
import Triage from './components/Triage'
import Tools from './components/Tools'
import Time from './components/Time'
import Result from './components/Result'
import { getVegetable } from './data/vegetables'

const STEPS = {
  WELCOME: 'welcome',
  TRIAGE: 'triage',
  TOOLS: 'tools',
  TIME: 'time',
  RESULT: 'result',
}

function App() {
  const [step, setStep] = useState(STEPS.WELCOME)
  const [vegetable, setVegetable] = useState(null)
  const [userData, setUserData] = useState({
    passedTriage: false,
    tools: {
      stove: false,
      pot: false,
      knife: false,
      fridge: false,
      freezer: false,
    },
    time: null,
  })

  const updateData = (key, value) => {
    setUserData(prev => ({ ...prev, [key]: value }))
  }

  const goTo = (nextStep) => setStep(nextStep)

  const reset = () => {
    setVegetable(null)
    setUserData({
      passedTriage: false,
      tools: {
        stove: false,
        pot: false,
        knife: false,
        fridge: false,
        freezer: false,
      },
      time: null,
    })
    setStep(STEPS.WELCOME)
  }

  const selectVegetable = (id) => {
    setVegetable(getVegetable(id))
    goTo(STEPS.TRIAGE)
  }

  const stepOrder = [STEPS.WELCOME, STEPS.TRIAGE, STEPS.TOOLS, STEPS.TIME, STEPS.RESULT]
  const currentStepIndex = stepOrder.indexOf(step)

  return (
    <div className="container">
      {step !== STEPS.WELCOME && (
        <div className="step-indicator">
          {stepOrder.slice(1).map((s, i) => (
            <div
              key={s}
              className={`step-dot ${
                i < currentStepIndex - 1 ? 'completed' : ''
              } ${i === currentStepIndex - 1 ? 'active' : ''}`}
            />
          ))}
        </div>
      )}

      {step === STEPS.WELCOME && (
        <Welcome onSelectVegetable={selectVegetable} />
      )}

      {step === STEPS.TRIAGE && vegetable && (
        <Triage
          vegetable={vegetable}
          onPass={() => {
            updateData('passedTriage', true)
            goTo(STEPS.TOOLS)
          }}
          onFail={() => {
            updateData('passedTriage', false)
            goTo(STEPS.RESULT)
          }}
          onBack={() => goTo(STEPS.WELCOME)}
        />
      )}

      {step === STEPS.TOOLS && (
        <Tools
          tools={userData.tools}
          onUpdate={(tools) => updateData('tools', tools)}
          onNext={() => goTo(STEPS.TIME)}
          onBack={() => goTo(STEPS.TRIAGE)}
        />
      )}

      {step === STEPS.TIME && (
        <Time
          tools={userData.tools}
          onSelect={(time) => {
            updateData('time', time)
            goTo(STEPS.RESULT)
          }}
          onBack={() => goTo(STEPS.TOOLS)}
        />
      )}

      {step === STEPS.RESULT && vegetable && (
        <Result
          vegetable={vegetable}
          userData={userData}
          onReset={reset}
        />
      )}
    </div>
  )
}

export default App
