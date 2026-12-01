import logo from '../assets/Roulotte.svg'
import './AppHeader.css'
import { useState } from 'react'

function AppHeader() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="app-header">
      <img src={logo} alt="" className="app-header-logo" />
      <span className="app-name">La Roulotte</span>
      <span className="business-name">Mon atelier</span>
      <div className="menu"><button className="burger-button" aria-label="Menu" aria-expanded={isOpen} onClick={()=> setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
        </button>
        {isOpen && (<nav className="burger-menu"><p>Le menu est ouvert!</p></nav>)}
        </div>
    </header>
  )
}

export default AppHeader