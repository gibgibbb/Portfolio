import atlasImage from '../assets/Atlas.png'
import antiqImage from '../assets/Antiq.png'
import adventurinoImage from '../assets/Adventurino.png'

export const portfolioData = {
  profile: {
    name: 'Kristian Lemuel W. Diaz',
    role: 'Full-Stack Software Developer',
    location: 'Lapu-Lapu City, Cebu, Philippines',
    phone: '+63 967 651 8702',
    email: 'kldiaz.work@gmail.com',
    intro:
      'Computer Science student building secure, production-minded web applications with a strong focus on clean UI and scalable architecture.',
  },
  about: {
    summary:
      'I am a Computer Science student at the University of San Carlos with hands-on experience across full-stack web development, API architecture, and interactive UI systems. I combine engineering discipline with practical delivery, from JWT-secured platforms to responsive interfaces and maintainable codebases. I am currently open to project-based and part-time internship opportunities where I can contribute to real-world frontend products while continuing to grow as a software engineer.',
  },
  skills: [
    {
      group: 'Languages',
      items: ['JavaScript (ES6+)', 'Java', 'SQL', 'HTML', 'CSS', 'Python', 'C'],
    },
    {
      group: 'Frontend',
      items: ['React.js', 'Tailwind CSS', 'Bootstrap 5', 'Responsive Design', 'Accessibility'],
    },
    {
      group: 'Backend & Data',
      items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST API Design', 'JWT Authentication'],
    },
    {
      group: 'Tools & Concepts',
      items: ['Git & GitHub', 'VS Code', 'Postman', '3-Tier Architecture', 'OOP', 'Data Structures & Algorithms'],
    },
  ],
  projects: [
    {
      title: 'Atlas',
      timeline: 'December 2024',
      image: atlasImage,
      description:
        'A full-stack itinerary platform where users create and securely share travel plans with permission-based access. Built with a 3-tier MERN architecture and JWT authentication, including API validation and robust error handling for production-like reliability.',
      githubUrl: 'https://github.com/gibgibbb/Atlas.git',
    },
    {
      title: 'ANTIQ',
      timeline: 'December 2023',
      image: antiqImage,
      description:
        'A records management web app focused on secure and efficient data workflows. I developed RESTful services with Express and MySQL while delivering a responsive React frontend designed for cross-browser and mobile usability.',
      githubUrl: 'https://github.com/gibgibbb/Antiq.git',
    },
    {
      title: 'Adventurino',
      timeline: 'May 2024',
      image: adventurinoImage,
      description:
        'A Java-based 2D adventure game featuring custom engine architecture, NPC interactions, and inventory mechanics. The project includes state-driven gameplay flow, collision handling, and performance-focused rendering at 60 FPS.',
      githubUrl: 'https://github.com/gibgibbb/Adventurino.git',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of San Carlos, Cebu City',
      period: 'Expected Graduation: December 2026',
    },
  ],
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/gibgibbb',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kristian-lemuel-diaz/',
    },
    {
      label: 'Email',
      href: 'mailto:kldiaz.work@gmail.com',
    },
  ],
}