

import profile from "../components/profile.jpeg"

function About() {
  return (
    <section className="about-section" id="about">
      <h2>About Me</h2>

      <div className="about-content">
        <figure className="profile-figure">
          <img
            width="300"
            height="400"
            src={profile}
            alt="Sanjay profile picture"
          />

          <figcaption>
            Sanjay - Web Developer
          </figcaption>
        </figure>

        <div className="about-text">
          <p>
            I'm a passionate Web Developer.
            A Information Technology student at RUAS
            with a strong interest in software development,
            AI and emerging technologies.
            I enjoy turning ideas into practical
            projects and exploring how technology
            can solve real-world problems.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About