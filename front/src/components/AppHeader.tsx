import logo from '../assets/Roulotte.svg'
import './AppHeader.css'

function AppHeader() {
  return (
    <header className="app-header">
      <img src={logo} alt="" className="app-header-logo" />
      <span className="app-name">La Roulotte</span>
      <span className="business-name">Mon atelier</span>
      <div className="menu"><button className="burger-button" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
        </button>
        </div>
    </header>
  )
}

export default AppHeader