export const contactData = {
    companyName:
        "Open Solutions Infrastructure Consultancy Services Pvt. Ltd.",

    shortName: "OSICS",

    office: {
        title: "Corporate Office",

        address:
            "623, Bestech Business Tower, Sector 48, Gurugram, Haryana – 122018, India",

        city: "Gurugram",

        state: "Haryana",

        country: "India",

        mapQuery:
            "Bestech Business Tower, Sector 48, Gurugram, Haryana 122018",
    },

    phone: {
        display: "+91-124-4283765",
        value: "+911244283765",
    },

    emails: {
        general: "info@osics.in",
        business: "bd@osics.in",
    },
};


// ==========================================
// ENQUIRY OPTIONS
// ==========================================

export const enquiryOptions = [
    {
        label: "General Enquiry",
        value: "general",
    },
    {
        label: "Business & Project Enquiry",
        value: "business",
    },
    {
        label: "Engineering Consultancy",
        value: "consultancy",
    },
    {
        label: "Business Partnership",
        value: "partnership",
    },
    {
        label: "Other",
        value: "other",
    },
];


// ==========================================
// INITIAL FORM DATA
// ==========================================

export const initialContactData = {
    fullName: "",
    email: "",
    phone: "",
    company: "",
    enquiryType: "",
    message: "",
};


// ==========================================
// CONTACT LINKS
// ==========================================

export const contactLinks = {
    phone: `tel:${contactData.phone.value}`,

    generalEmail: `mailto:${contactData.emails.general}`,

    businessEmail: `mailto:${contactData.emails.business}`,

    directions:
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            contactData.office.mapQuery
        )}`,

    mapEmbed:
        `https://maps.google.com/maps?q=${encodeURIComponent(
            contactData.office.mapQuery
        )}&z=16&output=embed`,
};


// ==========================================
// GENERATE ENQUIRY EMAIL
// ==========================================

export const generateContactEmail = (data) => {

    const fullName = data.fullName.trim();

    const enquiryLabel =
        enquiryOptions.find(
            (option) => option.value === data.enquiryType
        )?.label || "General Enquiry";

    const businessCategories = [
        "business",
        "consultancy",
        "partnership",
    ];

    // Select recipient based on enquiry type

    const recipient = businessCategories.includes(
        data.enquiryType
    )
        ? contactData.emails.business
        : contactData.emails.general;


    // Email subject

    const subject = `OSICS - ${enquiryLabel} - ${fullName.replace(/[\r\n]/g, " ")}`;


    // Email body

    const body = [
        "Dear OSICS Team,",

        "",

        "I would like to connect with your team regarding the following enquiry.",

        "",

        "CONTACT DETAILS",

        "--------------------------------",

        `Full Name: ${fullName}`,

        `Email Address: ${data.email.trim()}`,

        `Mobile Number: ${data.phone.trim()}`,

        `Company / Organisation: ${
            data.company.trim() || "Not provided"
        }`,

        `Enquiry Type: ${enquiryLabel}`,

        "",

        "MESSAGE",

        "--------------------------------",

        data.message.trim(),

        "",

        "Regards,",

        fullName,

    ].join("\r\n");


    // Generate encoded mailto URL

    const mailtoLink =
        `mailto:${recipient}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;


    return {
        recipient,
        subject,
        body,
        mailtoLink,
    };
};