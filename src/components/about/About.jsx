import React from 'react'
import './about.css'
import { FaGraduationCap } from 'react-icons/fa'
import { FiCode } from 'react-icons/fi'
import { VscFolderLibrary } from 'react-icons/vsc'

const About = () => {
  return (
    <section id='about'>
      <h5>Get to know</h5>
      <h2>About Me</h2>
      <div className='container about_container'>
        <div className='about_cards'>
          <article className='about_card'>
            <FaGraduationCap className='about_icon'/>
            <h5>M.Sc. AI</h5>
            <small>FAU Erlangen-Nürnberg</small>
          </article>
          <article className='about_card'>
            <FiCode className='about_icon'/>
            <h5>B.Sc. Software Engineering</h5>
            <small>UET Taxila (Honours)</small>
          </article>
          <article className='about_card'>
            <VscFolderLibrary className='about_icon'/>
            <h5>Focus</h5>
            <small>Machine Learning &amp; Web</small>
          </article>
        </div>
        <p>
          I'm a Master's student in Artificial Intelligence at FAU Erlangen-Nürnberg
          with a background in software engineering. I enjoy understanding how
          things work under the hood and turning that understanding into working
          software, from machine learning models to full web applications.
          I'm currently looking for Werkstudent, HiWi and thesis opportunities in AI/ML.
        </p>
        <a href='#contact' className='btn btn-primary'>Let's Talk</a>
      </div>
    </section>
  )
}

export default About
