import {
    TrendingUp,
    HardHat,
    UsersRound,
    Lightbulb,
} from "lucide-react";

// ==========================================
// RECRUITMENT CONFIGURATION
// ==========================================

export const careersConfig = {
    email: "info@osics.in",
    companyName: "OSICS",
};

// ==========================================
// CAREER BENEFITS
// ==========================================

export const careerBenefits = [
    {
        id: 1,
        icon: TrendingUp,
        title: "Professional Growth",
        description:
            "Develop your expertise and explore new opportunities in infrastructure and engineering consultancy.",
    },
    {
        id: 2,
        icon: HardHat,
        title: "Impactful Projects",
        description:
            "Contribute to meaningful infrastructure projects that help shape the future of communities.",
    },
    {
        id: 3,
        icon: UsersRound,
        title: "Collaborative Environment",
        description:
            "Work alongside engineering professionals across diverse disciplines and technical domains.",
    },
    {
        id: 4,
        icon: Lightbulb,
        title: "Learning & Innovation",
        description:
            "Explore innovative engineering solutions, modern technologies and new professional challenges.",
    },
];

// ==========================================
// EXPERIENCE OPTIONS
// ==========================================

export const experienceOptions = [
    "Fresher",
    "Less than 1 year",
    "1–3 years",
    "3–5 years",
    "5–10 years",
    "10–15 years",
    "15+ years",
];

// ==========================================
// INITIAL APPLICATION FORM
// ==========================================

export const initialApplicationData = {
    fullName: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    resumeLink: "",
    message: "",
};

// ==========================================
// GENERATE EMAIL CONTENT
// ==========================================

export const generateApplicationEmail = (data) => {
    const fullName = data.fullName.trim();
    const position = data.position.trim();

    const subject = `Job Application - ${position} - ${fullName}`;

    const body = [
        "Dear OSICS Recruitment Team,",
        "",
        "I would like to apply for a career opportunity at OSICS.",
        "",
        "APPLICATION DETAILS",
        "--------------------------------",
        `Full Name: ${fullName}`,
        `Email Address: ${data.email.trim()}`,
        `Mobile Number: ${data.phone.trim()}`,
        `Position Applied For: ${position}`,
        `Work Experience: ${data.experience}`,
        `Resume Link: ${data.resumeLink.trim() || "Not provided"}`,
        "",
        "Additional Message:",
        data.message.trim() || "Not provided",
        "",
        "Regards,",
        fullName,
    ].join("\r\n");

    const mailtoLink =
        `mailto:${careersConfig.email}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    return {
        subject,
        body,
        mailtoLink,
    };
};