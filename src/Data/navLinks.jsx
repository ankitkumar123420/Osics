export const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Us",
    path: "/about",
    children: [
      { name: "Company Profile", path: "/company-profile" },
      { name: "Vision & Mission", path: "/vision-mission" },
      { name: "Certification", path: "/certifications" },
    ],
  },
  {
  name: "Services",
  path: "/services",
  children: [
    {
      name: "Planning and Feasibility Studies",
      path: "/services/planning-feasibility-studies",
    },
    {
      name: "Environmental and Social Impact Studies",
      path: "/services/environmental-social-impact-studies",
    },
    {
      name: "Detailed Design",
      path: "/services/detailed-design",
    },
    {
      name: "Traffic and Transportation Studies",
      path: "/services/traffic-transportation-studies",
    },
    {
      name: "Investigation Including Geotechnical",
      path: "/services/geotechnical-investigation",
    },
    {
      name: "Detailed Project Preparation",
      path: "/services/detailed-project-preparation",
    },
    {
      name: "Techno-Economic / Financial Analysis",
      path: "/services/techno-economic-financial-analysis",
    },
    {
      name: "Construction Supervision",
      path: "/services/construction-supervision",
    },
    {
      name: "Project Management",
      path: "/services/project-management",
    },
    {
      name: "Operation & Maintenance",
      path: "/services/operation-maintenance",
    },
    {
      name: "Financial Viability Analysis for PPP Projects",
      path: "/services/ppp-financial-viability-analysis",
    },
    {
      name: "Third Party Inspection (TPI) & Quality Surveillance",
      path: "/services/third-party-inspection",
    },
    {
      name: "Claims Management",
      path: "/services/claims-management",
    },
    {
      name: "Bid Process Management",
      path: "/services/bid-process-management",
    },
  ],
},
  {
    name: "Sectors",
    path: "/#sectors",
    children: [
      { name: "Highways", path: "/sectors/expressways-highways" },
      { name: "Bridges", path: "/sectors/bridges-structures" },
      { name: "Buildings", path: "/sectors/building-architecture" },
      { name: "Tunnels", path: "/sectors/tunnels" },
      { name: "Railways", path: "/sectors/railways" },
      { name: "Airports", path: "/sectors/airports" },
      { name: "Water Resources", path: "/sectors/water-resources" },
      { name:"Environment & Social Sciences", path: "/sectors/environment-social-sciences" },
      { name: "Geotechnical Engineering" , path: "/sectors/geotechnical"}
    ],
  },
  {
    name: "Projects",
    path: "/projects",
  },
  {
    name: "Awards",
    path: "/awards",
  },
  {
    name: "Careers",
    path: "/careers",
  },
  {
    name: "Contact Us",
    path: "/contact",
  },
];