import React from 'react'
import './nav.css'
import {AiOutlineHome} from 'react-icons/ai'
import {AiOutlineUser} from 'react-icons/ai'
import {BiBook} from 'react-icons/bi'
import {VscFolderLibrary} from 'react-icons/vsc'
import {BiMessageSquareDetail} from 'react-icons/bi'
import {MdWorkOutline} from 'react-icons/md'
import { useState } from 'react'


const Nav = () => {
  const [activeNav , setActiveNav] = useState('#home')
  return (
    <nav>
        <a href='#home' onClick={() => setActiveNav ('#') } className= {activeNav === '#' ? 'active' : ''} ><AiOutlineHome/></a>
        <a href='#about' onClick={()=> setActiveNav ('#about')} className={activeNav === '#about' ? 'active' : ''} ><AiOutlineUser/></a>
                <a href='#work' onClick={()=> setActiveNav ('#work')} className={activeNav === '#work' ? 'active' : ''} ><MdWorkOutline/></a>
        <a href='#experience' onClick={()=> setActiveNav ('#experience')} className={activeNav === '#experience' ? 'active' : ''} ><BiBook/></a>
        <a href='#portfolio' onClick={()=> setActiveNav ('#portfolio')} className={activeNav === '#portfolio' ? 'active' : ''} ><VscFolderLibrary/></a>
        <a href='#contact' onClick={()=> setActiveNav ('#contact')} className={activeNav === '#contact' ? 'active' : ''} ><BiMessageSquareDetail/></a>
        
    </nav>
  )
}

export default Nav