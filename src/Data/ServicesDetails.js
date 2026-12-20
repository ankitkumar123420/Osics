// ==========================================
// AUTOMATIC IMAGE IMPORTS
// ==========================================

const images = import.meta.glob(
    "../assets/Services/**/*.{webp,jpg,jpeg,png,avif,WEBP,JPG,JPEG,PNG,AVIF}",
    {
        eager: true,
        query: "?url",
        import: "default",
    }
);

// ==========================================
// IMAGE RESOLVER
// ==========================================

const getImage = (name) => {
    const normalizedName = name.toLowerCase();

    const imagePath = Object.keys(images).find((path) => {
        const fileName = path
            .split("/")
            .pop()
            .replace(/\.[^.]+$/, "")
            .toLowerCase();

        return fileName === normalizedName;
    });

    if (imagePath) {
        return images[imagePath];
    }

    if (import.meta.env.DEV) {
        console.warn(`Service image not found: ${name}`);
    }

    return null;
};

// ==========================================
// SERVICE DETAILS
// ==========================================

export const serviceDetails = {
    "planning-feasibility-studies": {
        image: getImage("planning-feasibility"),
        alt: "Infrastructure engineers conducting project feasibility studies",
        title: "Planning and Feasibility Studies",
        description: "We provide end-to-end planning and feasibility studies to determine the practicality, cost, and benefits of infrastructure projects. Our team evaluates technical, financial, and environmental parameters to ensure the project is both viable and sustainable.",
        capabilities: [
            "Assessment of project alternatives and cost implications",
            "Identification of risks and mitigation strategies",
            "Demand forecasting and resource planning",
        ],
    },

    "environmental-social-impact-studies": {
        image: getImage("environmental-social"),
        alt: "Environmental assessment of an infrastructure development site",
        title: "Environmental and Social Impact Studies",
        description: "Our environmental and social impact studies help identify potential effects of projects on communities and ecosystems. We ensure compliance with national and international environmental standards.",
        capabilities: [
            "Baseline data collection and analysis.",
            "Environmental risk assessment and mitigation planning",
            "Social impact evaluation and stakeholder consultations",
        ],
    },

    "detailed-design": {
        image: getImage("detail-design"),
        alt: "Civil engineers reviewing detailed infrastructure design drawings",
        title: "Detail Design",
        description: "We deliver innovative and reliable design solutions for pavements, bridges, and other civil structures. Our designs focus on safety, durability, and ease of maintenance.",
        capabilities: [
            "Pavement design for highways, city roads, and industrial projects",
            "Structural design for bridges, flyovers, and culverts",
            "Design solutions for water supply & sanitation, and solid waste management",
            "Use of modern design software and global best practices",
        ],
    },

    "traffic-transportation-studies": {
        image: getImage("traffic-transportation"),
        alt: "Highway traffic and transportation network assessment",
        title: "Traffic and Transportation Studies",
        description: "Our traffic and transportation studies aim to improve mobility, reduce congestion, and enhance safety in transport systems.",
        capabilities: [
            "Traffic flow surveys and modelling",
            "Road safety audits and black-spot analysis",
            "Urban and regional transport planning",
        ],
    },

    "geotechnical-investigation": {
        image: getImage("geotechnical"),
        alt: "Geotechnical engineers performing soil investigation at a project site",
        title: "Investigation Including Geotechnical",
        description: "We conduct detailed geotechnical investigations to provide essential input for safe and efficient infrastructure design.",
        capabilities: [
            "Soil, rock, and groundwater analysis",
            "Laboratory and field testing of materials",
            "Recommendations for foundations and ground improvement techniques",
        ],
    },

    "detailed-project-preparation": {
        image: getImage("project-preparation"),
        alt: "Engineering team preparing detailed infrastructure project reports",
        title: "Detailed Project Preparation",
        description: "We prepare detailed project reports that serve as a blueprint for successful project execution. Our DPRs cover all technical, economic, and financial aspects.",
        capabilities: [
            "Engineering designs and cost estimates",
            "Project phasing and implementation strategies",
            "Environmental and social safeguards",
        ],
    },

    "techno-economic-financial-analysis": {
        image: getImage("financial-analysis"),
        alt: "Technical and financial analysis of infrastructure investments",
        title: "Techno–Economic / Financial Analysis",
        description: "Our experts analyse the technical and financial feasibility of projects to help clients make informed investment decisions.",
        capabilities: [
            "Capital and operating cost estimation",
            "Revenue modelling and risk assessment",
            "Economic rate of return and cost-benefit analysis",
        ],
    },

    "construction-supervision": {
        image: getImage("construction-supervision"),
        alt: "Civil engineers supervising construction activities on site",
        title: "Construction Supervision",
        description: "We provide independent supervision services to ensure projects are executed as per approved designs, budgets, and timelines.",
        capabilities: [
            "Quality control and material testing",
            "Monitoring contractor performance and progress",
            "Ensuring compliance with safety standards and specifications",
        ],
    },

    "project-management": {
        image: getImage("project-management"),
        alt: "Infrastructure project management team coordinating construction activities",
        title: "Project Management",
        description: "Our project management services ensure seamless execution from inception to completion.",
        capabilities: [
            "Scheduling and resource allocation",
            "Cost and quality monitoring.",
            "Coordination among stakeholders for timely delivery.",
        ],
    },

    "operation-maintenance": {
        image: getImage("operation-maintenance"),
        alt: "Infrastructure maintenance engineers inspecting highway assets",
        title: "Operation & Maintenance",
        description: "",
        capabilities: [
            "Efficient Operations and Maintenance Services for Sustainable Infrastructure Projects.",
        ],
    },

    "ppp-financial-viability-analysis": {
        image: getImage("ppp-projects"),
        alt: "Financial planning for public-private partnership infrastructure projects",
        title: "Financial Viability Analysis for PPP Projects",
        description: "We conduct financial viability analysis for Public-Private Partnership (PPP) projects, ensuring bankability and long-term success.",
        capabilities: [
            "Risk-sharing frameworks between public and private partners.",
            "Revenue stream analysis and financing strategies.",
            "Development of concession agreements and payment models",
        ],
    },

    "third-party-inspection": {
        image: getImage("third-party-inspection"),
        alt: "Independent quality inspection of civil infrastructure construction",
        title: "Third Party Inspection (TPI) & Quality Surveillance",
        description: "Our TPI services provide independent verification of quality and compliance at every stage of project execution.",
        capabilities: [
            "Inspection of materials, equipment, and workmanship",
            "Quality audits as per national and international standards",
            "Reporting and certification for accountability",
        ],
    },

    "claims-management": {
        image: getImage("claims-management"),
        alt: "Infrastructure consultants reviewing contractual claims and documents",
        title: "Claims Management",
        description: "We provide professional claims management services to help resolve disputes efficiently and maintain project progress.",
        capabilities: [
            "Contract review and claims identification",
            "Preparation and defense of claims",
            "Dispute resolution and arbitration support",
        ],
    },

    "bid-process-management": {
        image: getImage("bid-process-management"),
        alt: "Infrastructure consultants evaluating tender and procurement documents",
        title: "Bid Process Management",
        description: "We support clients in managing the entire bidding process with transparency and efficiency.",
        capabilities: [
            "Preparation of tender documents and RFPs",
            "Bid evaluation and comparison",
            "Advisory support in contract negotiations",
        ],
    },
};