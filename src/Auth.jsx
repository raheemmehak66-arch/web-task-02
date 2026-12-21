import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from './config/firebase'

function Auth({ isSignUp }) {
  const [user, setUser] = useState(null)

  useEffect(() => onAuthStateChanged(auth, setUser), [])

  async function handleSubmit(event) {
    event.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(event.target))
    const action = isSignUp ? createUserWithEmailAndPassword : signInWithEmailAndPassword
    try {
      await action(auth, email, password)
    } catch (error) {
      alert(error.message)
    }
  }

  if (user) {
    return (
      <main className="page card">
        <h1>Welcome!</h1>
        <p>Signed in as {user.email}</p>
        <button className="button" onClick={() => signOut(auth)}>Log Out</button>
      </main>
    )
  }

  return (
    <main className="page card">
      <h1>{isSignUp ? 'Sign Up' : 'Sign In'}</h1>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password (6+ characters)" minLength="6" required />
        <button className="button">{isSignUp ? 'Create Account' : 'Sign In'}</button>
      </form>
      <p>
        {isSignUp ? 'Already have an account? ' : 'New here? '}
        <Link to={isSignUp ? '/signin' : '/signup'}>{isSignUp ? 'Sign In' : 'Sign Up'}</Link>
      </p>
    </main>
  )
}

export default Auth
