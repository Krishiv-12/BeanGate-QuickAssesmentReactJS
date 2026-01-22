import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Landing from './components/Landing'
import Page2 from './components/Page2'
import Page3 from './components/Page3'

function App() {
  return (
    <div>
      < Landing />
      < Page2 />
      < Page3 />
    </div>
  )
}

export default App