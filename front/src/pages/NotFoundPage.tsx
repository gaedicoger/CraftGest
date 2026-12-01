import { Link } from "react-router"

function NotFoundPage() {
  return (
    <main>
      <h1>Page introuvable</h1>
      <Link to="/stock">Retour à l'accueil</Link>
    </main>
  )
}

export default NotFoundPage