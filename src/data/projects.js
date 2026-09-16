export const projectCategories = ["All", "Web", "3D", "Motion", "Branding"];

export const projects = [
  {
    id: "moody-player",
    index: "01",
    title: "Moody Player",
    category: "Web",
    year: "2025",
    description:
      "Moody Player is a full-stack web music player designed to deliver a mood-based listening experience through a clean, interactive, and responsive interface.",
    tags: ["React", "Tailwind", "Node.js", "Express", "MongoDB", "REST API"],
    gradient: "linear-gradient(135deg, #7c5cff 0%, #ff6b9d 100%)",
    image: "/images/moody-player_Mockup.png",
    link: "https://github.com/Wanijya/moody-player",
    featured: true,
  },
  {
    id: "spotify",
    index: "02",
    title: "Harmoniq Music",
    category: "Full Stack",
    year: "2026",
    description:
      "A real-time music streaming platform built with a microservices architecture, featuring synchronized playback across multiple devices.",
    tags: ["React", "Node.js", "Socket.io", "Redis", "RabbitMQ", "Docker"],
    gradient: "linear-gradient(135deg, #1db954 0%, #121212 100%)",
    image: "/images/spotify_mockup.png",
    link: "https://github.com/Wanijya/spotify-system/",
    featured: true,
  },
  {
    id: "dogstudio-clone",
    index: "03",
    title: "Creative Studio Clone",
    category: "Frontend · 3D",
    year: "2026",
    description:
      "A responsive creative studio website recreation featuring immersive 3D visuals, smooth animations and interactive motion experiences.",
    tags: ["React", "Three.js", "React Three Fiber", "GSAP", "Framer Motion"],
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    image: "/images/dogwebsite_mockup.png",
    link: "https://github.com/Wanijya/React-Wolf",
    featured: true,
  },
  {
    id: "gallery-website",
    index: "04",
    title: "Color Combinations Gallery",
    category: "Web",
    year: "2024",
    description:
      "A responsive creative studio static website featuring immersive smooth animations and interactive motion experiences.",
    tags: ["React", "GSAP", "Locomotive Scroll", "CSS", "HTML"],
    gradient: "linear-gradient(135deg, #14b8a6 0%, #6366f1 100%)",
    image: "/images/colourcombination.png",
    link: "https://colourcombination.vercel.app/",
    featured: true,
  },
  // {
  //   id: "orbit",
  //   index: "05",
  //   title: "Orbit Dashboard",
  //   category: "Web",
  //   year: "2023",
  //   description:
  //     "Data-heavy analytics dashboard with fluid micro-interactions.",
  //   tags: ["React", "D3", "GSAP"],
  //   gradient: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
  //   image: "",
  //   link: "#",
  //   featured: false,
  // },
  // {
  //   id: "terrain",
  //   index: "06",
  //   title: "Terrain Explorer",
  //   category: "3D",
  //   year: "2023",
  //   description: "Procedural terrain generator with shader-based atmosphere.",
  //   tags: ["GLSL", "Three.js", "Vite"],
  //   gradient: "linear-gradient(135deg, #22c55e 0%, #0f766e 100%)",
  //   image: "",
  //   link: "#",
  //   featured: false,
  // },
];

export const featuredProjects = projects.filter((p) => p.featured);
