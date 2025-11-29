import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  //let counter = 5;

  const [counter, setCounter] = useState(15);

  const addValue = () => {
    if (counter < 20) {
      setCounter(counter + 1);
    }
  }

  function removeValue() {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  }

  return (
    <>
      <h1>Chai Aur Chai</h1>
      <h2>Counter value: {counter}</h2>

      <button
        onClick={addValue}
      >Increment {counter}</button>
      <br />
      <button
        onClick={removeValue}
      >Decrement {counter}</button>
      <p>Footer: {counter}</p>
    </>
  )
}

export default App
