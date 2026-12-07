import { useEffect, useState } from 'react'
import './App.css'
import profile from './assets/profile.jpg'

function App() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch('/api/projects')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load projects')
        return response.json()
      })
      .then((data) => setProjects(data))
      .catch(() => setStatus('Unable to load projects.'))
      .finally(() => setLoading(false))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('Sending...')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong')
      }

      setStatus(data.message)
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      setStatus(error.message)
    }
  }

  return (
    <div className="portfolio">
      <nav>
        <h2>Saranya</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <img src={profile} alt="Saranya" className="profile-img" />
        <p>Hello, I'm</p>
        <h1>Saranya M</h1>
        <h2>AI & Machine Learning Student</h2>
        <p>
          Passionate about technology, programming
          and building creative projects.
        </p>
        <a className="btn" href="#contact">Contact Me</a>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>
          I am a B.E. Artificial Intelligence and
          Machine Learning student at Dhanalakshmi
          College of Engineering.
        </p>
      </section>

      <section id="skills">
        <h2>My Skills</h2>
        <div className="skills">
          <span>Python</span>
          <span>C</span>
          <span>C++</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Machine Learning</span>
          <span>React</span>
        </div>
      </section>

      <section id="projects">
        <h2>My Projects</h2>

        {loading && <p>Loading projects...</p>}

        {!loading && projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span>{project.tech}</span>
          </div>
        ))}
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <p>Email: saranyam.aiml2025@dce.edu.in</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <textarea
            placeholder="Your Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />

          <button type="submit">Send Message</button>
          <p>{status}</p>
        </form>
      </section>

      <footer>
        © 2026 Saranya. All Rights Reserved.
      </footer>
    </div>
  )
}

export default App