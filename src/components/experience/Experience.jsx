import React from 'react'
import './experience.css'
import { BsPatchCheckFill } from 'react-icons/bs'

// Edit these lists to match your real skills.
const skillGroups = [
  {
    title: 'AI & Machine Learning',
    skills: [
      'Python',
      'PyTorch',
      'TensorFlow / Keras',
      'OpenCV',
      'Hugging Face',
      'LLMs & AI agents',
      'RAG',
      'NumPy & Pandas',
      'scikit-image',
      'Search & planning algorithms',
    ],
  },
  {
    title: 'Software Engineering',
    skills: [
      'C++',
      'Java',
      'JavaScript & React',
      'PHP & TYPO3',
      'SQL',
      'MATLAB',
      'Git',
      'Docker',
      'Linux',
    ],
  },
]

const Experience = () => {
  return (
    <section id='experience'>
      <h5>What I Work With</h5>
      <h2>Skills</h2>

      <div className='container experience_container'>
        {skillGroups.map(({ title, skills }) => (
          <div key={title}>
            <h3>{title}</h3>
            <div className='experience_content'>
              {skills.map((skill) => (
                <article className='experience_details' key={skill}>
                  <BsPatchCheckFill className='experience_details-icons'/>
                  <h4>{skill}</h4>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
