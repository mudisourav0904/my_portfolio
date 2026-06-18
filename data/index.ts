export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Education", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "Bachelor of Computer Applications graduate with hands-on software and data engineering exposure.",
    description: "Profile Summary",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title:
      "Based in Bangalore, Karnataka and open to entry-level technology opportunities.",
    description: "Location",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Python, PHP, JavaScript, MySQL, DBT, Snowflake",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title:
      "Strong understanding of ETL workflows, data warehousing, incremental loading, SCD Type 2, and database design.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title:
      "Currently focused on cloud data engineering and responsive web application projects.",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Want to connect with Sourav Mudi?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "MEDICA – Hospital Management System",
    des: "Hospital management platform for appointment scheduling, healthcare service discovery, responsive UI, and MySQL-backed patient record handling.",
    img: "/p1.svg",
    iconLists: ["/jsm-logo.png", "/tail.svg", "/c.svg", "/app.svg", "/git.svg"],
    stack: "HTML, CSS, JavaScript, JSP, MySQL",
    link: "#projects",
  },
  {
    id: 2,
    title: "TAKEATRIP – Online Travel Agency",
    des: "Travel booking web application enabling trip reservations, accommodation management, relational booking schemas, and PHP-powered dynamic workflows.",
    img: "/p2.svg",
    iconLists: ["/jsm-logo.png", "/tail.svg", "/c.svg", "/app.svg", "/git.svg"],
    stack: "HTML, CSS, JavaScript, PHP, MySQL",
    link: "#projects",
  },
  {
    id: 3,
    title: "Airbnb End-to-End Data Engineering Project",
    des: "Cloud data pipeline processing Airbnb datasets through Bronze, Silver, and Gold layers with DBT incremental models, SCD Type 2 snapshots, tests, macros, and documentation.",
    img: "/p3.svg",
    iconLists: [
      "/cloud.svg",
      "/dockerName.svg",
      "/app.svg",
      "/git.svg",
      "/c.svg",
    ],
    stack: "Snowflake, DBT, AWS S3, Python, Git",
    link: "#projects",
  },
];

export const testimonials = [
  {
    quote:
      "Bachelor of Computer Applications with a CGPA of 8.03, building a foundation in software development, database design, and practical project delivery.",
    name: "Banwarilal Bhalotia College",
    title: "BCA | 2021 – 2024 | CGPA: 8.03",
  },
  {
    quote:
      "Completed senior secondary education under CBSE with strong academic performance and continued focus on technology studies.",
    name: "St. Xaviers High School",
    title: "AISSCE (CBSE) | 2019 – 2021 | 78.4%",
  },
  {
    quote:
      "Completed secondary education under CBSE with an 81% score, establishing the academic base for further computer applications studies.",
    name: "D.A.V Public School",
    title: "AISSE (CBSE) | 2018 | 81%",
  },
];

export const companies = [
  {
    id: 1,
    name: "Python",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "JavaScript",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "MySQL",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "Snowflake",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "DBT",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Languages",
    desc: "Python, C++, PHP, JavaScript",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Web Technologies",
    desc: "HTML5, CSS3, JSP, MySQL",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Data Engineering",
    desc: "DBT, Snowflake, AWS S3, ETL Pipelines",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Tools & Concepts",
    desc: "Git, Microsoft PowerPoint, Data Warehousing, Incremental Loading, SCD Type 2, Database Design",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "mailto:infosourav090@gmail.com",
    label: "Email Sourav Mudi",
  },
  {
    id: 2,
    img: "/wha.svg",
    link: "tel:+918170847875",
    label: "Call Sourav Mudi",
  },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.google.com/maps/search/?api=1&query=Bangalore%2C%20Karnataka",
    label: "Bangalore, Karnataka",
  },
];
