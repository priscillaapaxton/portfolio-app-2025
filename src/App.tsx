import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [letters, setLetters] = useState<string[]>([])
  const [displayLetterIndex, setDisplayLetterIndex] = useState(0)
  const colorArray = ['blue', 'red', 'goldenrod', 'orange', 'blue', 'purple', 'orchid', 'palevioletred', 'olivedrab', 'palegreen']
  const [displayWelcome, setDisplayWelcome] = useState(true)
  const myPrompt = 'hello my name is Priscilla and this is the very beginning of my site'
  const myPromptArray = myPrompt.split('')


  function handleMouseOver() {
    if (displayWelcome) {
      setDisplayWelcome(false)
      let everyTwo = 0
      let intervalCount = 0
      const interval = setInterval(() => {
        intervalCount += 1
        setDisplayLetterIndex(intervalCount)
        everyTwo += 1
        console.log('index', displayLetterIndex, intervalCount, everyTwo)
        if (everyTwo >= myPromptArray.length) clearInterval(interval)
      }, 150)
    } 

  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setInput(value)

    const splitLetters = value.split('')
    setLetters(splitLetters)
    console.log(splitLetters)
  }

  return (
    <>
      <div className="card">
        <input 
          type='text'
          value={input} 
          onChange={handleInputChange}></input>
        <p>
          The current input is: {input}
        </p>
        <div className='letter-map'>
          {letters.map((letter, index) => (
            <p style={{ color: colorArray[index % colorArray.length] }}>
            {letter}</p>
          ))}
        </div>
        <div className='info-container'> 
            <p className={displayWelcome ? 'before-fade-out' : 'fade-out'}
              onMouseOver={handleMouseOver}
              >start here</p>
            <div className='about-me'>{!displayWelcome && myPromptArray.map((letter, index) => (
              <p 
                key={index}
                style={{color: colorArray[index % colorArray.length], visibility: index < displayLetterIndex ? 'visible' : 'hidden', display: 'inline'}}>{letter === ' ' ? '\u00A0' : letter}</p>
            ))}
            </div>
        </div>
      </div>
    </>
  )
}

export default App
