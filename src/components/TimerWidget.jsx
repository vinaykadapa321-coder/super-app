import {useState, useEffect} from 'react'

const TimerWidget = () => {
  const [seconds, setSeconds] = useState(60)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let timer

    if (isRunning && seconds > 0) {
      timer = setInterval(() => {
        setSeconds(prev => prev - 1)
      }, 1000)
    }

    return () => clearInterval(timer)
  }, [isRunning, seconds])

  return (
    <div>
      <h2>Timer</h2>

      <h3>{seconds} sec</h3>

      <button onClick={() => setIsRunning(true)}>
        Start
      </button>

      <button onClick={() => setIsRunning(false)}>
        Pause
      </button>

      <button
        onClick={() => {
          setSeconds(60)
          setIsRunning(false)
        }}
      >
        Reset
      </button>
    </div>
  )
}

export default TimerWidget