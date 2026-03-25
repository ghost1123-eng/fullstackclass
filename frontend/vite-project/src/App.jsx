import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import First from './first'
import Second from './second'
import Third from './third'
import Fourth from './fourth'
import { BrowserRouter,Router, Route } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Route path='/first' element={<First/>}/>
    <Route path='/second' element={<Second/>}/>
    <Route path='/third' element={<Third/>}/>
    <Route path='/fourth' element={<Fourth/>}/>
    </BrowserRouter>
    </>
  )
}

export default App
