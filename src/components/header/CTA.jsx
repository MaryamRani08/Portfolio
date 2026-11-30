import React from 'react'
import CV from '../../assets/CV.pdf'

const CTA = () => {
  return (
    <div className='cta'>
        <a href={CV} download='Maryam_Rani_CV.pdf' className='btn'>Download CV</a>
        <a href='#portfolio' className='btn'>View Projects</a>
        <a href='#contact' className='btn btn-primary'>Let's Talk</a>
    </div>
  )
}

export default CTA