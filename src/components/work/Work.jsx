import React from 'react'
import './work.css'

// Newest first. Add a new entry at the top when you start a new job.
const jobs = [
  {
    role: 'Student Research Assistant: AI Agents & LLMs',
    place: 'Hochschule München',
    date: 'Oct 2026 – Present',
    points: [
      'Building LLM-based AI agent prototypes in Langdock for research on AI support in entrepreneurship and career design.',
      'Reviewing research on agent architectures and turning findings into prototype designs and evaluation workflows.',
    ],
  },
  {
    role: 'Student Research Assistant: Industrial Automation',
    place: 'TH Nürnberg Georg Simon Ohm',
    date: 'Dec 2024 – Mar 2026',
    points: [
      'Developed and tested C++ simulation components for industrial automation, with a focus on algorithm design and runtime optimization.',
      'Validated simulation results against experimental data in MATLAB and documented findings for the research team.',
    ],
  },
  {
    role: 'Teaching Assistant',
    place: 'UET Taxila',
    date: '2022',
    points: ['Supported C++ and Java programming labs and helped students with debugging.'],
  },
  {
    role: 'Software Development Intern',
    place: '3am Technologies',
    date: '2021',
    points: ['Developed TYPO3/PHP extensions and fixed backend issues.'],
  },
]

const Work = () => {
  return (
    <section id='work'>
      <h5>Where I've Worked</h5>
      <h2>Experience</h2>
      <div className='container work_container'>
        {jobs.map(({ role, place, date, points }) => (
          <article className='work_item' key={role + date}>
            <div className='work_head'>
              <h3>{role}</h3>
              <small className='work_date'>{date}</small>
            </div>
            <h4 className='work_place'>{place}</h4>
            <ul>
              {points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Work