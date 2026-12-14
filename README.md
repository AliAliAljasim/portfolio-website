# Portfolio Website

A modern, responsive portfolio website built with React and Framer Motion featuring smooth animations and transitions.

## What is in it

- One screen, no page scrolling: a dock switches between Home, About, Projects, Skills, WIP and Contact
- A full-screen Three.js particle scene that reshapes and moves for each screen and project
- Project panels with their own links (`/projects/:id`), including a CPU simulation for the CPU32 project
- Contact form that opens the visitor's email app (there is no mail server)
- Animation follows the device's reduced-motion setting, asking first when the device has it turned off (`?motion=on` or `?motion=off` changes the choice)

React, React Router, Framer Motion, Three.js, Tailwind CSS 4 and Vite.

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Customization

1. **Personal Information**: Edit `src/data/portfolioData.js` to update your personal information, skills, projects, and experience.

2. **Styling**: Colors and fonts are custom properties at the top of `src/styles/index.css`.

3. **Content**: Update the content in each component to match your personal brand.

4. **Images**: Replace placeholder images in the projects section with your actual project screenshots.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

The project can be deployed to any static hosting service:

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service (Netlify, Vercel, GitHub Pages, etc.)

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or need help customizing the portfolio, feel free to open an issue or reach out!

