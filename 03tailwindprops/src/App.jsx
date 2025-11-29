import { useState } from 'react'
import { Card } from './components/Card'
import './App.css'

function App() {

  const obj = {
    title: ["Chai Aur React", "Coffee Aur Code"]
  }

  return (
    <>
      <Card myObj={obj} />

    </>
  )
}

export default App
