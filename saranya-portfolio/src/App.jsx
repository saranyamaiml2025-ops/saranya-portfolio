import './App.css'
import profile from './assets/profile.jpg'

function App() {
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
        <div className="project-card">
          <h3>Image Similarity Search Capstone</h3>
          <p>
            A machine learning project that finds
            similar images by comparing their
            visual features.
          </p>
          <span>Python | Machine Learning | Streamlit</span>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <p>Email: saranyam.aiml2025@dce.edu.in</p>
      </section>

      <footer>
        © 2026 Saranya. All Rights Reserved.
      </footer>
    </div>
  )
}

export default App