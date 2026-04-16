import { useState } from 'react'
import './App.css'

// JavaScript version of the GCD algorithm from gcd.py
function findGreatestCommonDivisor(firstNumber, secondNumber) {
  while (secondNumber !== 0) {
    const temp = secondNumber
    secondNumber = firstNumber % secondNumber
    firstNumber = temp
  }
  return Math.abs(firstNumber)
}

function App() {
  const [firstNumber, setFirstNumber] = useState('')
  const [secondNumber, setSecondNumber] = useState('')
  const [result, setResult] = useState(null)

  const handleCalculate = () => {
    const num1 = parseInt(firstNumber)
    const num2 = parseInt(secondNumber)
    
    if (isNaN(num1) || isNaN(num2)) {
      alert('Please enter valid numbers')
      return
    }
    
    const gcd = findGreatestCommonDivisor(num1, num2)
    setResult(gcd)
  }

  const handleReset = () => {
    setFirstNumber('')
    setSecondNumber('')
    setResult(null)
  }

  return (
    <div className="app-container">
      <section id="center">
        <div>
          <h1>Greatest Common Divisor (GCD) Calculator</h1>
          <p>Calculate the GCD of two numbers using the Euclidean algorithm</p>
        </div>

        <div className="calculator-container">
          <div className="input-group">
            <label>First Number:</label>
            <input
              type="number"
              value={firstNumber}
              onChange={(e) => setFirstNumber(e.target.value)}
              placeholder="Enter first number"
            />
          </div>

          <div className="input-group">
            <label>Second Number:</label>
            <input
              type="number"
              value={secondNumber}
              onChange={(e) => setSecondNumber(e.target.value)}
              placeholder="Enter second number"
            />
          </div>

          <div className="button-group">
            <button className="calculate-btn" onClick={handleCalculate}>
              Calculate GCD
            </button>
            <button className="reset-btn" onClick={handleReset}>
              Reset
            </button>
          </div>

          {result !== null && (
            <div className="result">
              <h2>Result</h2>
              <p>The greatest common divisor is: <strong>{result}</strong></p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default App
