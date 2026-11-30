import React from 'react'
import './header.css'
import CTA  from './CTA'
import HeaderSocials from './HeaderSocials'


function Header() {
  return (
    <header id='home'>
      <div className="container header_container">
        <h5 className='text-light'>Hello, I'm</h5>
        <h1>Maryam Rani</h1>
        <h4 className='header_role'>M.Sc. Artificial Intelligence student at FAU Erlangen-Nürnberg</h4>
        <p className='header_tagline text-light'>
          Software engineer turned AI student, building machine learning and
          web applications. Open to Werkstudent and thesis roles in AI/ML.
        </p>
        <CTA />
        <HeaderSocials />
        <HeaderSocials />

        <a href='#contact' className='scroll_down'>Scroll Down</a>
      </div>
    </header>
  )
}

export default Header