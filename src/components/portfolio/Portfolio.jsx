import React from 'react'
import './portfolio.css'

// Edit this list: one entry per project.
// "github" = link to that project's own repo, "demo" = live link (or leave '' to hide the button).
const projects = [
  {
    title: 'Project title 1',
    description: 'One or two sentences: what it does and what you used.',
    tech: ['Python', 'PyTorch'],
    github: 'https://github.com/MaryamRani08',
    demo: '',
  },
  {
    title: 'Project title 2',
    description: 'One or two sentences: what it does and what you used.',
    tech: ['Python', 'scikit-learn'],
    github: 'https://github.com/MaryamRani08',
    demo: '',
  },
  {
    title: 'Portfolio Website',
    description: 'This website: a responsive personal portfolio built with React.',
    tech: ['React', 'CSS'],
    github: 'https://github.com/MaryamRani08/Portfolio',
    demo: '',
  },
]

const Portfolio = () => {
  return (
    <section id='portfolio'>
      <h5>My Recent Work</h5>
      <h2>Projects</h2>
      <div className='container portfolio_container'>
        {projects.map(({ title, description, tech, github, demo }) => (
          <article className='portfolio_item' key={title}>
            <h3>{title}</h3>
            <p className='text-light'>{description}</p>
            <ul className='portfolio_tech'>
              {tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className='portfolio_item-cta'>
              <a href={github} className='btn' target='_blank' rel='noreferrer'>GitHub</a>
              {demo && (
                <a href={demo} className='btn btn-primary' target='_blank' rel='noreferrer'>Live Demo</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Portfolio
