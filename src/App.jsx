import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter as Router,Route,Routes} from "react-router-dom"
import Company from './Pages/Company'
import Products from './Pages/Products'
import Team from './Pages/Team'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
        <Navbar/>
      <Routes >
        <Route  path='/' element={<Company/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/team" element={<Team/>}/>
      </Routes>
      <Footer/>
    </Router>

    
  )
}

export default App
