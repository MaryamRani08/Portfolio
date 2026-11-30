# Maryam Rani · Portfolio

My personal portfolio website, built with React. It introduces my background in software engineering and artificial intelligence, the skills I work with and a selection of my projects.

**Live site:** _add your link here after deploying_

![Portfolio screenshot](screenshots/home.png)

## Features

- Responsive single-page layout for desktop and mobile
- Sections for about, skills, projects and contact
- Projects and skills defined as simple data lists, easy to update
- Contact form that sends messages with EmailJS
- Floating navigation bar with smooth scrolling

## Tech Stack

- [React 18](https://react.dev/) with [Vite](https://vite.dev/)
- CSS (custom properties for theming)
- [React Icons](https://react-icons.github.io/react-icons/)
- [EmailJS](https://www.emailjs.com/) for the contact form

## Getting Started

You need [Node.js](https://nodejs.org/) (LTS version).

```bash
git clone https://github.com/MaryamRani08/Portfolio.git
cd Portfolio
npm install
npm start
```

The site opens at http://localhost:5173.

To create a production build:

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx              # Page layout and section order
├── index.css            # Global styles and color theme
└── components/
    ├── header/          # Intro, call-to-action buttons, social links
    ├── nav/             # Floating navigation bar
    ├── about/           # Education and short bio
    ├── experience/      # Skills
    ├── portfolio/       # Projects
    ├── contact/         # Contact options and form
    └── footer/
```

## Contact

- LinkedIn: [Maryam Rani](https://www.linkedin.com/in/maryam-r-9b781a290)
- GitHub: [@MaryamRani08](https://github.com/MaryamRani08)
