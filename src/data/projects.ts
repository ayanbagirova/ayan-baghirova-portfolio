export interface Project {
  /** URL segment: /projects/:slug */
  slug: string;
  title: string;
  /** Short label shown next to the title on the card, e.g. "Website" */
  category: string;
  description: string;
  technologies: string[];
  /** Path inside /public (swap in a real screenshot any time) */
  image: string;
  year: string;
  overview: string;
  features: string[];
  role: string[];
  liveUrl?: string;
  repoUrl?: string;
}

/**
 * Add, remove or edit projects here — the cards, the routes and the
 * details pages are all generated from this array.
 */
export const projects: Project[] = [
  {
    slug: "marketo",
    title: "Marketo",
    category: "Website",
    description:
      "A multi-page web application built on a PHP MVC architecture with a responsive, hand-crafted interface.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MVC"],
    image: "/projects/marketo.png",
    year: "2026",
    overview:
      "Marketo is a web application structured around the MVC pattern. The goal was a fast, clean interface on the front end, backed by well-separated models, views and controllers so the project stays easy to extend.",
    features: [
      "Responsive layouts that adapt from mobile to wide desktop screens",
      "MVC structure separating data, logic and presentation",
      "Interactive UI behaviour written in vanilla JavaScript",
      "Consistent, reusable styling across all pages",
    ],
    role: [
      "Built the responsive front end from HTML, CSS and JavaScript",
      "Worked with the PHP MVC back end to connect views to real data",
    ],
    liveUrl: "https://marketo.globalhost.az",
  },
  {
    slug: "uluturan-prime",
    title: "Uluturan Prime",
    category: "Website",
    description:
      "A responsive website built with HTML, CSS, JavaScript and a PHP MVC back end.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MVC"],
    image: "/projects/uluturan-prime.png",
    year: "2026",
    overview:
      "Uluturan Prime is a production website combining a polished, responsive interface with a PHP MVC foundation. I focused on turning the design into accurate, accessible markup and smooth interactions.",
    features: [
      "Pixel-accurate, fully responsive interface",
      "PHP MVC architecture for maintainable page logic",
      "Lightweight JavaScript interactions without heavy dependencies",
      "Clean, semantic markup",
    ],
    role: [
      "Implemented the interface from the design",
      "Handled frontend and backend integration on the PHP side",
    ],
    liveUrl: "https://uluturanprime.az",
  },
  {
    slug: "matrix-academy",
    title: "Matrix Academy",
    category: "Website",
    description:
      "The Matrix Academy website, built with React and TypeScript during my frontend internship.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    image: "/projects/matrix-academy.png",
    year: "2026",
    overview:
      "A modern website for Matrix Academy built with React and TypeScript. I translated Figma designs into reusable components and worked on integrating the interface with backend data.",
    features: [
      "Component-based architecture in React and TypeScript",
      "Responsive layouts built from Figma designs",
      "Frontend and backend integration",
      "Multi-language ready routing",
    ],
    role: [
      "Developed responsive pages with modern frontend technologies",
      "Translated Figma designs into functional web interfaces",
      "Worked on frontend and backend integration",
    ],
    liveUrl: "https://matrixacademy.edu.az/az",
  },
  {
    slug: "decision-board",
    title: "Decision Board",
    category: "Web application",
    description:
      "A clean, mobile-friendly web app designed to make everyday decisions easier.",
    technologies: ["React", "JavaScript", "Tailwind CSS"], 
    image: "/projects/decision-board.png",
    year: "2026", 
    overview:
      "Decision Board is a web application built around one idea: making decisions easier. I designed and built a simple, focused interface that helps users think through their options clearly, and made sure it works smoothly on both mobile and desktop screens.",
    features: [
      "Simple, distraction-free interface focused on one task",
      "Fully responsive layout that works on phones, tablets and desktops",
      "Fast, interactive UI built with a component-based architecture",
      "Deployed on Vercel for quick, reliable loading",
    ],
    role: [
      "Designed and built the complete user interface",
      "Implemented the interactive behaviour and application logic",
      "Deployed the project to Vercel",
    ],
    liveUrl: "https://decision-board-five.vercel.app",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
