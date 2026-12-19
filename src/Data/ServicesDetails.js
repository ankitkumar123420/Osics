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
        description:
            "Our planning and feasibility studies provide a comprehensive foundation for infrastructure development by evaluating technical, economic, environmental and operational considerations. We support informed decision-making and practical project implementation.",
        capabilities: [
            "Technical feasibility studies",
            "Infrastructure development planning",
            "Alternative alignment assessment",
            "Economic viability assessment",
            "Project risk identification",
        ],
    },

    "environmental-social-impact-studies": {
        image: getImage("environmental-social"),
        alt: "Environmental assessment of an infrastructure development site",
        description:
            "We evaluate the environmental and social implications of infrastructure projects to support sustainable development, responsible resource utilization and effective impact mitigation.",
        capabilities: [
            "Environmental impact assessment",
            "Social impact assessment",
            "Environmental management planning",
            "Stakeholder consultation",
            "Impact mitigation strategies",
        ],
    },

    "detailed-design": {
        image: getImage("detailgit-design"),
        alt: "Civil engineers reviewing detailed infrastructure design drawings",
        description:
            "Our detailed engineering design services focus on developing technically sound, efficient and practical infrastructure solutions with consideration for safety, functionality, durability and project requirements.",
        capabilities: [
            "Highway and geometric design",
            "Structural engineering design",
            "Bridge and pavement design",
            "Engineering drawings and specifications",
            "Design review and optimization",
        ],
    },

    "traffic-transportation-studies": {
        image: getImage("traffic-transportation"),
        alt: "Highway traffic and transportation network assessment",
        description:
            "We undertake comprehensive traffic and transportation studies to understand mobility requirements, evaluate transportation networks and support efficient infrastructure planning.",
        capabilities: [
            "Traffic volume surveys",
            "Origin and destination studies",
            "Traffic demand forecasting",
            "Transportation network planning",
            "Road safety assessments",
        ],
    },

    "geotechnical-investigation": {
        image: getImage("geotechnical"),
        alt: "Geotechnical engineers performing soil investigation at a project site",
        description:
            "Our investigation services provide essential insights into site conditions, soil characteristics and subsurface properties to support reliable engineering and foundation design decisions.",
        capabilities: [
            "Geotechnical site investigation",
            "Soil and material testing",
            "Subsurface condition assessment",
            "Foundation recommendations",
            "Geotechnical reporting",
        ],
    },

    "detailed-project-preparation": {
        image: getImage("project-preparation"),
        alt: "Engineering team preparing detailed infrastructure project reports",
        description:
            "We support infrastructure development through comprehensive technical studies, engineering documentation, cost estimation and structured project implementation planning.",
        capabilities: [
            "Detailed Project Reports (DPR)",
            "Engineering surveys",
            "Technical specifications",
            "Project cost estimation",
            "Implementation planning",
        ],
    },

    "techno-economic-financial-analysis": {
        image: getImage("financial-analysis"),
        alt: "Technical and financial analysis of infrastructure investments",
        description:
            "Our techno-economic and financial analysis services evaluate project viability and investment potential to support effective infrastructure development decisions.",
        capabilities: [
            "Economic feasibility assessment",
            "Cost-benefit analysis",
            "Financial modelling",
            "Investment appraisal",
            "Sensitivity and risk analysis",
        ],
    },

    "construction-supervision": {
        image: getImage("construction-supervision"),
        alt: "Civil engineers supervising construction activities on site",
        description:
            "We provide construction supervision services focused on engineering quality, technical compliance, progress monitoring and effective execution of infrastructure projects.",
        capabilities: [
            "On-site construction supervision",
            "Quality assurance and quality control",
            "Construction progress monitoring",
            "Technical compliance assessment",
            "Construction documentation",
        ],
    },

    "project-management": {
        image: getImage("project-management"),
        alt: "Infrastructure project management team coordinating construction activities",
        description:
            "Our integrated project management services support effective planning, coordination, monitoring and reporting throughout the infrastructure development lifecycle.",
        capabilities: [
            "Project planning and scheduling",
            "Resource coordination",
            "Cost and progress monitoring",
            "Project risk management",
            "Performance reporting",
        ],
    },

    "operation-maintenance": {
        image: getImage("operation-maintenance"),
        alt: "Infrastructure maintenance engineers inspecting highway assets",
        description:
            "We support the long-term reliability, operational efficiency and performance of infrastructure assets through structured operation and maintenance strategies.",
        capabilities: [
            "Infrastructure condition assessment",
            "Maintenance planning",
            "Asset performance monitoring",
            "Operational assessments",
            "Preventive maintenance strategies",
        ],
    },

    "ppp-financial-viability-analysis": {
        image: getImage("ppp-projects"),
        alt: "Financial planning for public-private partnership infrastructure projects",
        description:
            "We assess the financial viability of Public-Private Partnership projects to support investment decisions, risk evaluation and sustainable infrastructure development.",
        capabilities: [
            "PPP financial modelling",
            "Revenue and expenditure forecasting",
            "Investment viability assessment",
            "Risk allocation analysis",
            "Financial sensitivity analysis",
        ],
    },

    "third-party-inspection": {
        image: getImage("third-party-inspection"),
        alt: "Independent quality inspection of civil infrastructure construction",
        description:
            "Our independent inspection and quality surveillance services support adherence to engineering specifications, technical standards and project quality requirements.",
        capabilities: [
            "Independent technical inspections",
            "Material quality verification",
            "Construction quality surveillance",
            "Technical compliance reporting",
            "Quality audit support",
        ],
    },

    "claims-management": {
        image: getImage("claims-management"),
        alt: "Infrastructure consultants reviewing contractual claims and documents",
        description:
            "We assist infrastructure stakeholders in assessing contractual claims, reviewing technical documentation and managing project-related claim matters.",
        capabilities: [
            "Contractual claim assessment",
            "Delay analysis",
            "Technical documentation review",
            "Claim preparation assistance",
            "Dispute resolution support",
        ],
    },

    "bid-process-management": {
        image: getImage("bid-process-management"),
        alt: "Infrastructure consultants evaluating tender and procurement documents",
        description:
            "Our bid process management services support structured procurement, technical evaluation and efficient selection processes for infrastructure development projects.",
        capabilities: [
            "Tender document preparation",
            "Technical bid evaluation",
            "Procurement assistance",
            "Bidder qualification assessment",
            "Contract award support",
        ],
    },
};