import { useState, type SubmitEvent } from 'react'
import logo from '../assets/Roulotte.svg'

type MeResponse = {
    id: number
    role: string
}
function LoginPage() {
  const [mail, setMail] = useState('') //Usestate pour le champ mail, mail contient la valeur, set sert à la changer, démarre vide quand le composant est chargé
  const [password, setPassword] = useState('')
  const [error, setError]= useState('')

 async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault() //empêche la navigateur de rafraichir la page comme elle contient un formulaire
    setError('')

    const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mail, password }),
  })

  if (!response.ok) {
    setError('Identifiants incorrects')
    return
  }

  const user: MeResponse = await response.json()
  console.log(user)
  }

  return (
    <main className="login-page">
        <img src={logo} alt="S" className="login-logo" />
        <h1 className='brand-name'>La Roulotte</h1>
    <form onSubmit={handleSubmit} className="login-card">
      <h2>Connexion</h2>

      <label htmlFor="mail">Email</label>
      <input id="mail" type="email" value={mail}
             onChange={(e) => setMail(e.target.value)} required />

      <label htmlFor="password">Mot de passe</label>
      <input id="password" type="password" value={password}
             onChange={(e) => setPassword(e.target.value)} required />

        {error && <p role="alert">{error}</p>}

      <button type="submit">Se connecter</button>
    </form>
    </main>
  )
}

export default LoginPage