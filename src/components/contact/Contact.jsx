import React from 'react'
import './contact.css'
import {MdOutlineEmail} from 'react-icons/md'
import {FaLinkedinIn} from 'react-icons/fa'
import{ useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_dr5fdcf', 'template_ng2xc8a', form.current, 'yueODItIuKSy41U_F')
      .then((result) => {
          console.log(result.text);
      }, (error) => {
          console.log(error.text);
      });
      e.target.reset()
  };

  return (
    <section id='contact'>
      <h5>
        Get In Touch
      </h5>
      <h2>
        Contact Me
      </h2>

      <div className='container contact_container'>
        <div className='contact_options'>
          <article className='contact_option'>
            <MdOutlineEmail className='contact_option-icon'/>
            <h4>
              Email
            </h4>
            <h5>
            maryamrani0822@gmail.com
            </h5>
            <a href='mailto:maryamrani0822@gmail.com'>
              Send a message
            </a>
          </article>
                   <article className='contact_option'>
            <FaLinkedinIn className='contact_option-icon'/>
            <h4>
              LinkedIn
            </h4>
            <h5>
              Maryam Rani
            </h5>
            <a href='https://www.linkedin.com/in/maryam-r-9b781a290' target='_blank' rel='noreferrer'>
              Connect
            </a>
          </article>
        </div>
        <form ref={form} onSubmit={sendEmail}>
          <input type='text' name='name' placeholder='Your Full Name' required/>
          <input type='email' name='email' placeholder='Your Email' required/>
          <textarea name='message' rows='7' placeholder='Your Message' required/>
          <button type='submit' className='btn btn-primary'>
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact