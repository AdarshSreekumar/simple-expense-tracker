import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import FirstPage from './pages/FirstPage'
import TrackerPage from './pages/TrackerPage'

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<FirstPage/>}/>
      <Route path='/trackerpage' element={<TrackerPage/>}/>
    </Routes>
      
    </>
  )
}

export default App
