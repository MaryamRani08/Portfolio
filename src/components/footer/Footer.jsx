import React from 'react'
import './footer.css'
import {FaLinkedinIn} from 'react-icons/fa'
import {FiGithub} from 'react-icons/fi'

const Footer =() => {
  return (
    <footer>
      <a href='#home' className='footer_logo'>Maryam Rani</a>

      <ul className='permalinks'>
        <li>
          <a href='#home'>Home</a>
        </li>
        <li>
          <a href='#about'>About</a>
        </li>
               <li>
          <a href='#work'>Experience</a>
        </li>
        <li>
          <a href='#experience'>Skills</a>
        </li>
        <li>
          <a href='#portfolio'>Portfolio</a>
        </li>
        <li>
          <a href='#contact'>Contact</a>
        </li>
      </ul>

      <div className="footer_socials">
        <a href='https://www.linkedin.com/in/maryam-r-9b781a290' target='_blank' rel='noreferrer'><FaLinkedinIn/></a>
        <a href='https://github.com/MaryamRani08' target='_blank' rel='noreferrer'><FiGithub/></a>
      </div>

      <div className="footer_copyright">
        <small>
          &copy; 2026 Maryam Rani
        </small>
      </div>
    </footer>
  )
}

export default Footer