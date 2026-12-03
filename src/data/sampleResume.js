
export const SAMPLE_RESUME = {
  personalInfo: {
    fullName: "Alex Morgan",
    jobTitle: "Frontend Developer",
    email: "alex.morgan@example.com",
    phone: "+65 6000 0000",
    location: "Singapore",
    website: "alexmorgan.dev",
    linkedin: "linkedin.com/in/alexmorgan",
  },

  summary:
    "Frontend Developer with 3 years of experience building responsive, accessible web applications. Skilled in React, JavaScript, and modern CSS, with a focus on reusable components, maintainable code, and user-friendly interfaces.",

  experience: [
    {
      id: "experience-1",
      company: "BrightPath Digital",
      position: "Frontend Developer",
      location: "Singapore",
      startDate: "2023-06",
      endDate: "",
      isCurrent: true,
      bullets: [
        "Developed reusable React components for multiple product modules, improving consistency and reducing duplicated UI code.",
        "Improved page performance by optimizing assets and reducing unnecessary component re-renders.",
        "Collaborated with designers and backend developers to deliver responsive features across desktop and mobile devices.",
      ],
    },
    {
      id: "experience-2",
      company: "PixelWorks Studio",
      position: "Junior Web Developer",
      location: "Singapore",
      startDate: "2022-01",
      endDate: "2023-05",
      isCurrent: false,
      bullets: [
        "Built and maintained responsive web pages using HTML, CSS, and JavaScript.",
        "Fixed UI bugs and improved cross-browser consistency through testing and code reviews.",
      ],
    },
  ],

  education: [
    {
      id: "education-1",
      institution: "Example Polytechnic",
      qualification: "Diploma in Information Technology",
      location: "Singapore",
      startDate: "2019-04",
      endDate: "2022-03",
      details: "Focused on web development and software engineering fundamentals.",
    },
  ],

  skills: [
    {
      id: "skills-1",
      category: "Frontend",
      items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design"],
    },
    {
      id: "skills-2",
      category: "Tools & Technologies",
      items: ["Git", "Vite", "REST APIs", "Figma"],
    },
  ],

  projects: [
    {
      id: "project-1",
      name: "Personal Portfolio Website",
      role: "Frontend Developer",
      link: "alexmorgan.dev",
      technologies: ["React", "CSS3", "Vite"],
      bullets: [
        "Created a responsive portfolio to showcase projects and technical experience.",
        "Built reusable page sections and accessible navigation components.",
      ],
    },
  ],

  certifications: [
    {
      id: "certification-1",
      name: "Responsive Web Design",
      issuer: "Example Learning Platform",
      date: "2023",
      link: "",
    },
  ],

  settings: {
    template: "modern",
    accentColor: "#2563eb",
  },
};

// Always create an editable copy instead of changing SAMPLE_RESUME.
export function createSampleResume() {
  return structuredClone(SAMPLE_RESUME);
}
