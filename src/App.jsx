import { Link, Route, Routes } from 'react-router'
import { addDoc, collection } from 'firebase/firestore'
import { db } from './config/firebase'
import Auth from './Auth.jsx'

function Home() {
  return (
    <>
      <header className="hero">
        <h1>Welcome to My Web App</h1>
        <p>Built with React and Vite by Mehak</p>
        <Link className="button" to="/about">Learn More</Link>
      </header>
      <main className="cards">
        <div className="card"><h3>⚡ Fast</h3><p>Powered by Vite.</p></div>
        <div className="card"><h3>🧩 Components</h3><p>Reusable React parts.</p></div>
        <div className="card"><h3>📱 Responsive</h3><p>Works on any screen.</p></div>
      </main>
    </>
  )
}

function About() {
  return (
    <main className="page card">
      <h1>About Us</h1>
      <p>I am Mehak, a web developer learning modern technologies.</p>
      <p>Skills: HTML, CSS, JavaScript and React.</p>
    </main>
  )
}

function Contact() {
  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.target
    const data = Object.fromEntries(new FormData(form))
    try {
      await addDoc(collection(db, 'messages'), data)
      alert('Message saved!')
      form.reset()
    } catch (error) {
      alert('Error: ' + error.message)
    }
  }

  return (
    <main className="page card">
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Your email" required />
        <textarea name="message" placeholder="Your message" rows="4" required />
        <button className="button">Send</button>
      </form>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/signin" element={<Auth key="signin" />} />
      <Route path="/signup" element={<Auth key="signup" isSignUp />} />
    </Routes>
  )
}

export default App