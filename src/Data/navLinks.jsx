export const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Us",
    path: "/about",
    children: [
      { name: "Company Overview", path: "/company-overview" },
      { name: "Vision & Mission", path: "/vision-mission" },
      { name: "Certification", path: "/certifications" },
    ],
  },
  {
    name: "Services",
    path: "/services",
    children: [
      { name: "Highways", path: "/services/highways" },
      { name: "Bridges", path: "/services/bridges" },
      { name: "Tunnels", path: "/services/tunnels" },
      { name: "Railways", path: "/services/railways" },
      { name: "Airports", path: "/services/airports" },
    ],
  },
  {
    name: "Projects",
    path: "/projects",
  },
  {
    name: "Careers",
    path: "/careers",
  },
];