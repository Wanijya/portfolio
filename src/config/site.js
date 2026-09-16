export const site = {
  name: "Wanijya Bisen",
  role: "Full-stack Software Developer",
  tagline:
    "Crafting immersive digital experiences at the intersection of design, motion and code and Full-stack software developer building fast, scalable products with modern JavaScript, Java and cloud-native tooling.",
  email: "wanijyabisen02@gmail.com",
  location: "Remote / Worldwide",
  availability: "Available for freelance",
  portrait: "/images/waniport.png", // e.g. '/images/portrait.jpg'
  url: import.meta.env.VITE_SITE_URL || "https://yourdomain.com",
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || "",
};

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Contact", path: "/contact" },
];
