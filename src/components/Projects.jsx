

import weatherImage from "../components/weather.jpg"
import TODOImage from "../components/Todo.jpg"

function Projects() {
  const projects = [
    {
      title: "Weather App",
      description: "Real Time Weather Dashboard",
      image: weatherImage,
      alt: "Weather app preview",
    },

    {
      title: "TODO App",
      description: "Dashboard",
      image: TODOImage,
      alt: "TODO app preview",
    },
  ]

  return (
    <section className="project-section" id="project">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.title}
          >
            <img
              width="300"
              height="400"
              src={project.image}
              alt={project.alt}
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              <span className="tag">React</span>
              <span className="tag">API</span>
            </div>

            <a href="#" className="button">
              Live Demo
            </a>

            <a href="#" className="button">
              GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects