const DATA = {
    skills: [
        { name: "JavaScript", level: 75 },
        { name: "React", level: 70 },
        { name: "TypeScript", level: 72 },
        { name: "Node.js", level: 78 },
        { name: "Tailwind CSS", level: 75 },
        { name: "Python", level: 80 },
        { name: "Machine Learning (BERT, Random Forest)", level: 75 },
        { name: "Data Structures & Algorithms (DSA)", level: 85 },
        { name: "PostgreSQL / MongoDB", level: 80 },
        { name: "Next.js", level: 80 }
    ],

    projects: [
        {
            title: "JOURNY - AI-Powered Journaling App",
            description: "A personal journaling platform that analyzes daily reflections using AI to provide mood insights and emotional growth tracking.",
            technologies: ["Next.js", "React", "Azure OpenAI", "Clerk.js", "Cosmos DB"],
            github: "https://github.com/Twahaaa/JOURNY"
        },
        {
            title: "ProjectStack - Student Project Platform",
            description: "A web platform for college students to upload, explore, and showcase projects with secure authentication and filtering by tech stack.",
            technologies: ["Next.js", "TypeScript", "PostgreSQL (NeonDB)", "Prisma", "NextAuth"],
            github: "https://github.com/Ajiet-DevNation/project_stack"
        },
        {
            title: "Multiclass Diagnosis Classification",
            description: "A multimodal ML model combining structured biopsy data and unstructured text using Random Forest and BERT to predict oral disease classes.",
            technologies: ["Python", "BERT", "Random Forest", "Pandas", "NumPy"],
            github: null
        },
        {
            title: "Wavelength-Aware DSFormer for HSI Classification",
            description: "An enhanced DSFormer architecture with wavelength token pyramids and adaptive sparse attention for improved hyperspectral image classification.",
            technologies: ["PyTorch", "Transformers", "Python", "HSI Datasets"],
            github: "https://github.com/Twahaaa/DSFormer-modified"
        }
    ],

    bioData: [
        {
            icon: "public/icons/fullname.svg",
            label: "Full Name",
            value: "Aboobakkar Twaha",
            details: "People call me Tawa as well :)",
            color: "var(--minty)"
        },
        {
            icon: "public/icons/dob.svg",
            label: "Date of Birth",
            value: "November 22, 2005",
            details: "Same Birthday as Scarlett Johansson and Mark Ruffalo :D",
            color: "var(--mochi)"
        },
        {
            icon: "public/icons/location.svg",
            label: "Location",
            value: "Mangalore, India",
            details: "Based in a tier-3 city with a global outlook",
            color: "var(--toffee)"
        },
        {
            icon: "public/icons/email.svg",
            label: "Email",
            value: "abubakkertwaha@gmail.com",
            details: "Open to collaboration and project discussions",
            color: "var(--nougat)"
        },
        {
            icon: "public/icons/hobbies.svg",
            label: "Hobbies & Interests",
            value: "Reading, Coding, Exploring ML & AI, Music",
            details: "Always learning and experimenting with tech",
            color: "var(--meringue)"
        },
        {
            icon: "public/icons/languages.svg",
            label: "Languages",
            value: "English, Hindi, Kannada",
            details: "While learning a lot of other coding languages as well :D",
            color: "var(--minty)"
        }
    ],

    contactInfo: [
        {
            icon: "public/icons/email.svg",
            label: "Email",
            value: "abubakkertwaha@gmail.com",
            href: "mailto:abubakkertwaha@gmail.com",
            color: "rgba(252, 231, 187, 0.2)"
        },
        {
            icon: "public/icons/github.svg",
            label: "GitHub",
            value: "github.com/Twahaaa",
            href: "https://github.com/Twahaaa",
            color: "rgba(209, 183, 165, 0.2)"
        },
        {
            icon: "public/icons/linkedin.svg",
            label: "LinkedIn",
            value: "linkedin.com/in/aboobakkar-twaha",
            href: "https://www.linkedin.com/in/aboobakkar-twaha",
            color: "rgba(159, 196, 189, 0.2)"
        },
        {
            icon: "public/icons/leetcode.svg",
            label: "LeetCode",
            value: "leetcode.com/u/abubakkertwaha",
            href: "https://leetcode.com/u/abubakkertwaha/",
            color: "rgba(240, 177, 164, 0.2)"
        }
    ]
};
