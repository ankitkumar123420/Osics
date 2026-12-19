const images = import.meta.glob(
    "../assets/Awards/**/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}",
    {
        eager: true,
        query: "?url",
        import: "default",
    }
);

const getImage = (name) => {
    const path = Object.keys(images).find(
        (path) =>
            path.split("/").pop()
                .replace(/\.[^.]+$/, "")
                .toLowerCase() === name.toLowerCase()
    );

    return path ? images[path] : null;
};

export const awardsData = [
    {
        id: 1,
        slug: "champions-of-change-bihar-2025",

        title: "Champions of Change Bihar Award 2025",

        description:
            "OSICS was honoured with the Champions of Change Bihar Award 2025, presented by Hon'ble Shri Arif Mohammed Khan, Governor of Bihar, at the IFIE Awards in Patna.",

        image: getImage("award-main"),

        alt: "Champions of Change Bihar Award presentation ceremony",

        certificate: {
            image: getImage("award-certificate"),
            title: "Champions of Change Bihar Award Certificate",
            alt: "Champions of Change Bihar Award 2025 certificate",
        },
    },
];