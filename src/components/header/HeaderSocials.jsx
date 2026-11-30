import React from 'react'
import { FaLinkedinIn } from 'react-icons/fa';
import {AiOutlineMail} from 'react-icons/ai'
import {FiGithub} from 'react-icons/fi'


const HeaderSocials = () => {
  return (
    <div className='header_socials'>
        <a href='https://www.linkedin.com/in/maryam-r-9b781a290' target='_blank' rel='noreferrer'><FaLinkedinIn/></a>
        <a href='mailto:maryamrani0822@gmail.com' target='_blank' rel='noreferrer'><AiOutlineMail/></a>
        <a href='https://github.com/MaryamRani08' target='_blank' rel='noreferrer'><FiGithub/></a>
    </div>

  )
}

export default HeaderSocials