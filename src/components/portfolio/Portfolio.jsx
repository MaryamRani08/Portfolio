import React from 'react'
import './portfolio.css'

// Edit this list: one entry per project.
// "github" = link to that project's own repo, "demo" = live link (or leave '' to hide the button).
const projects = [
  {
    title: 'AI Lead Qualification Pipeline',
    description: 'End-to-end pipeline that discovers, cleans, enriches and ranks 375 Berlin property managers for B2B sales, combining rule-based and LLM extraction. A hallucination guard requires a verbatim source quote for every LLM claim; a hand-checked sample reached 92% field accuracy.',
    tech: ['Python', 'Gemini', 'LLM extraction', 'Regression tests'],
    github: 'https://github.com/MaryamRani08/heidi-lead-pipeline',
    demo: '',
  },
  {
    title: 'Wildlife Species Recognition',
    description: 'Trained EfficientNet and ResNet50 models to classify species in camera-trap images and tested generalization on data from an unseen reserve. Experiments tracked in Weights & Biases; model deployed as a Streamlit app. FAU project (10 ECTS).',
    tech: ['PyTorch', 'EfficientNet', 'ResNet50', 'W&B', 'Streamlit'],
    github: 'https://github.com/MaryamRani08/wildlife-species-recognition',
    demo: '',
  },
  {
    title: 'Comment Toxicity Classifier',
    description: 'Multi-label deep learning model that detects six types of toxic comments, trained on the Jigsaw dataset, with an interactive Gradio demo.',
    tech: ['TensorFlow', 'Bi-LSTM', 'NLP', 'Gradio'],
    github: 'https://github.com/MaryamRani08/comment-toxicity-classifier',
    demo: '',
  },
  {
    title: 'Webcam Face Detection',
    description: 'Face detection with bounding-box regression on a pretrained VGG16 backbone, from data collection and annotation to real-time webcam inference with OpenCV.',
    tech: ['TensorFlow', 'VGG16', 'OpenCV'],
    github: 'https://github.com/MaryamRani08/webcam_face_detection',
    demo: '',
  },
  {
    title: 'Computer Vision & Pattern Recognition',
    description: 'Image localization and classification pipeline with Hough Transform and RANSAC, evaluated for robustness under challenging image conditions. Also covers writer retrieval, demosaicing and HDR imaging. FAU, grade 1.0.',
    tech: ['Python', 'OpenCV', 'scikit-image', 'RANSAC'],
    github: 'https://github.com/MaryamRani08/computer-vision-course-project',
    demo: '',
  },
  {
    title: 'CartFlow: TYPO3 eCommerce Extension',
    description: 'TYPO3 extension for products, categories, shopping carts, orders, customers, payments and checkout workflows.',
    tech: ['PHP', 'TYPO3', 'Extbase', 'Fluid'],
    github: 'https://github.com/MaryamRani08/typo3-cartflow',
    demo: '',
  },
  {
    title: 'E-Scrap Collector App',
    description: 'Android marketplace for recyclable materials that connects citizens with scrap collectors, with authentication, listings and location features. Bachelor final year project.',
    tech: ['Java', 'Android', 'Firebase', 'Google Maps API'],
    github: 'https://github.com/MaryamRani08/E-Scrap-Collector-App',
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
