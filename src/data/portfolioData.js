export const personalInfo = {
  name: "Chanaka Sandeep",
  role: "Industrial Information Technology Undergraduate",
  institution: "Uva Wellassa University",
  tagline: "Industrial Information Technology Undergraduate at Uva Wellassa University",
  location: "Badulla / Colombo, Sri Lanka",
  email: "chanakasandeep777@gmail.com",
  linkedin: "https://www.linkedin.com/in/chanaka-sandeep-aa154a266/",
  instagram: "https://www.instagram.com/_chanaka_gallage",
  phone: "+94711151218",
  github: "https://github.com/chanaka999",
  cvUrl: "#", // Replace with direct link or path to CV pdf
  about: {
    lead: "Bridging the gap between software engineering, quality assurance, and real-world business execution.",
    paragraphs: [
      "I am an Industrial Information Technology undergraduate at Uva Wellassa University of Sri Lanka with a strong passion for IT Project Management, Business Analysis, Manual Quality Assurance (QA), and intuitive UI/UX Design.",
      "Beyond technical coursework, I bring a hands-on entrepreneurial mindset. Having established and actively managed my own structural fabrication and construction business (Chanaka Enterprises), I approach digital products through a pragmatic lens: understanding user needs, evaluating risk, streamlining workflows, and delivering tangible value on schedule."
    ],
    highlights: [
      {
        title: "IT Project Management & Agile",
        desc: "Experienced with sprint planning, requirement documentation, and team coordination."
      },
      {
        title: "Business Analysis & QA",
        desc: "Skilled in drafting user stories, identifying process bottlenecks, and thorough manual test case execution."
      },
      {
        title: "UI/UX & Frontend Architecture",
        desc: "Designing user-centric wireframes and implementing clean, responsive interfaces with React and Tailwind CSS."
      },
      {
        title: "Entrepreneurial Leadership",
        desc: "Proven track record managing operations, budgeting, client delivery, and structural fabrication."
      }
    ]
  }
};

export const skillsData = [
  {
    category: "Tech Skills",
    description: "Core technical stack, databases, and modern web technologies",
    icon: "code",
    skills: [
      { name: "Web Development", level: "Advanced", highlight: true },
      { name: "PHP", level: "Proficient", highlight: true },
      { name: "MySQL", level: "Proficient", highlight: true },
      { name: "Basic React", level: "Intermediate", highlight: true },
      { name: "HTML5 & Modern CSS", level: "Advanced", highlight: false },
      { name: "Tailwind CSS", level: "Proficient", highlight: false },
      { name: "REST APIs", level: "Intermediate", highlight: false },
      { name: "Git & Version Control", level: "Proficient", highlight: false }
    ]
  },
  {
    category: "Professional Skills",
    description: "Methodologies, quality assurance, analysis, and digital design",
    icon: "check-circle",
    skills: [
      { name: "Manual QA", level: "Advanced", highlight: true },
      { name: "UI/UX Design", level: "Proficient", highlight: true },
      { name: "Business Analysis", level: "Proficient", highlight: true },
      { name: "Agile / Scrum", level: "Proficient", highlight: true },
      { name: "Requirement Gathering", level: "Advanced", highlight: false },
      { name: "Test Case Design", level: "Advanced", highlight: false },
      { name: "Wireframing & Prototyping", level: "Proficient", highlight: false },
      { name: "Risk Assessment", level: "Intermediate", highlight: false }
    ]
  },
  {
    category: "Other & Leadership",
    description: "Business management, structural engineering, and operations",
    icon: "briefcase",
    skills: [
      { name: "Entrepreneurship", level: "Practicing Founder", highlight: true },
      { name: "Structural Fabrication", level: "Expert", highlight: true },
      { name: "Resource & Budget Allocation", level: "Experienced", highlight: false },
      { name: "Client & Stakeholder Relations", level: "Proficient", highlight: false },
      { name: "Operational Management", level: "Experienced", highlight: false },
      { name: "Practical Problem Solving", level: "Advanced", highlight: false }
    ]
  }
];

export const projectsData = [
  {
    id: "unialloc",
    title: "UniAlloc",
    subtitle: "Smart University Resource Allocation & Booking System",
    category: "Web Application / Full Stack",
    description: "A centralised system for Uva Wellassa University to manage and book university resources - lecture halls, labs, equipment and study spaces - built as a Group IIT-18 team project.",
    problemSolved: "Replaces manual, scattered resource booking with real-time availability, search and filtering, and a clear booking request and approval flow.",
    tags: ["Web Development", "Full Stack", "Team Project", "Uva Wellassa University"],
    features: [
      "Role-based access for students, staff and admins",
      "Real-time availability with search and filtering",
      "Booking requests with approval / rejection flow",
      "Personal dashboards, admin controls and notifications"
    ],
    role: "Team Member - Group IIT-18",
    status: "Completed / Academic Milestone",
    accent: "crimson"
  },
  {
    id: "boarding-platform",
    title: "Student Boarding Accommodation Platform",
    subtitle: "University Marketplace & Housing Portal",
    category: "Web Application / Full Stack",
    description: "A centralized, web-based accommodation marketplace engineered specifically to connect university students with verified boarding house owners around campus.",
    problemSolved: "Eliminates physical door-to-door hunting and unverified middleman fees by providing transparent pricing, room inspection photos, and direct owner communication.",
    tags: ["Web Development", "PHP", "MySQL", "UI/UX Design", "Agile"],
    features: [
      "Student & Landlord multi-role authentication",
      "Dynamic search filters by distance, amenities, and rent budgets",
      "Verified listings with photo galleries and map directions",
      "Direct inquiry and reservation request system"
    ],
    role: "Lead Full-Stack Developer & UI/UX Designer",
    status: "Completed / Academic Milestone",
    accent: "crimson"
  },
  {
    id: "billing-app",
    title: "Business Billing & Revenue Tracking App",
    subtitle: "Commercial Android Utility",
    category: "Mobile Application / FinTech Utility",
    description: "A specialized native Android application built to digitize daily sales, generate quick customer receipts, automate payment reminder messaging, and track net cash flow.",
    problemSolved: "Replaces manual paper ledgers with instant digital receipts, automated SMS/messaging reminders, and real-time daily profit-and-loss insights.",
    tags: ["Android", "Manual QA", "Business Analysis", "Mobile UX", "SQLite"],
    features: [
      "Instant billing and itemized digital invoice generation",
      "Automated messaging dispatch for pending credit balances",
      "Daily, weekly, and monthly revenue summaries & expense breakdown",
      "Offline-first local database support for high reliability"
    ],
    role: "Product Owner, Business Analyst & QA Tester",
    status: "In Active Use / Production",
    accent: "crimson"
  },
  {
    id: "chanaka-enterprises",
    title: "Chanaka Enterprises",
    subtitle: "Structural Construction & Fabrication Business",
    category: "Real-World Business Venture & Engineering",
    description: "Founder and operational head of a metal fabrication and structural construction business delivering custom ironwork, industrial roofing, trusses, and architectural fabrication.",
    problemSolved: "Demonstrates practical engineering problem-solving, real-world project estimation, material stress considerations, workforce management, and client contract execution.",
    tags: ["Entrepreneurship", "Structural Fabrication", "Project Management", "Operations"],
    features: [
      "End-to-end project lifecycle from structural blueprint to final erection",
      "Budget estimation, material sourcing, and precision welding fabrication",
      "On-site quality assurance, structural load safety, and timeline adherence",
      "Managed client portfolios spanning residential and commercial projects"
    ],
    role: "Founder & Operations Director",
    status: "Active Enterprise",
    accent: "crimson"
  }
];
