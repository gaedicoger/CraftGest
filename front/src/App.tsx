import {BrowserRouter, Routes, Route, Navigate} from 'react-router'
import LoginPage from './pages/LoginPage'
import StockPage from './pages/StockPage'
import SalePage from './pages/SalePage'
import StatPage from './pages/StatPage'
import RequireAuth from './components/RequireAuth'
import NotFoundPage from './pages/NotFoundPage'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter> {/*Active le routing et surveille l'adresse URL*/}
      <Routes> {/*Liste les routes*/}
        <Route path="/connexion" element={<LoginPage/>} />
      <Route element={<RequireAuth />}>
        <Route element={<Layout />}>
          <Route path="/stock" element={<StockPage/>} /> {/*Si l'adresse est /stock affiche "StockPage"*/}
          <Route path="/ventes" element={<SalePage/>} />
          <Route path="/stats" element={<StatPage/>} />
        </Route>
      </Route>
        <Route path="/" element={<Navigate to="/stock" />} /> {/*La première page a afficher après la connexion c'est stock*/}
        <Route path="*" element={<NotFoundPage />} /> {/*N'importe quelle autre adresse : page introuvable*/}
      </Routes>
    </BrowserRouter>
  )
}

export default App