import logo from '../assets/Roulotte.svg'
import './AppHeader.css'
import { useState } from 'react'
import {NavLink, useNavigate} from 'react-router'
import { logout } from '../api/authApi'

function AppHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate =useNavigate()

  async function handleLogout() {
  await logout()
  navigate('/connexion')
}

  function closeMenu() {
    setIsOpen(false)
  }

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
        {isOpen && (<nav className="burger-menu"><NavLink to="/stock" onClick={closeMenu} >Stock</NavLink>
          <NavLink to="/ventes" onClick={closeMenu}>Ventes</NavLink>
          <NavLink to="/stats" onClick={closeMenu}>Statistiques</NavLink><button className="logout-button" onClick={handleLogout}>
          Se déconnecter
          </button></nav>
      )}
        </div>
    </header>
  )
}

export default AppHeader