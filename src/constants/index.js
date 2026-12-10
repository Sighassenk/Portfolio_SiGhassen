import {
    Code2,
    Smartphone,
    Palette,
    Server,
    Database,
    Wrench,
} from "lucide-react";
const navLinks = [

    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",popover: "wifi",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
        popover: "user"

    },
    {
        id: 4,
        img: "/icons/mode.svg",
    },
];
const users = [
    { id: 1, name: "Si Ghassen", avatar: "/images/avatar.jpeg", current: true },
    { id: 2, name: "Guest", avatar: "/images/guest.png" },
];
const POPOVER_CONFIG = {
    wifi: { isOpen: false },
    user: { isOpen: false },
};

const dockApps = [
    {
        id: "finder",
        name: "Portfolio", // was "Finder"
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "safari",
        name: "Articles", // was "Safari"
        icon: "safari.png",
        canOpen: true,
    },
    {
        id: "photos",
        name: "Gallery", // was "Photos"
        icon: "photos.png",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact", // or "Get in touch"
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills", // was "Terminal"
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "trash",
        name: "Archive", // was "Trash"
        icon: "trash.png",
        canOpen: false,
    },
];

const blogPosts = [
    {
        id: 1,
        date: "Nov 7, 2026",
        title:
            "Zustand: State Management Without the Redux Boilerplate",
        image: "/images/blog1.png",
        link: "https://dev.to/ghassen_khaldi_ac8aef8ea2/zustand-state-management-without-the-redux-boilerplate-4bda",
    },
    {
        id: 2,
        date: "Dec 9, 2026",
        title: "Why Greedy Algorithms Work (And When They Don't)",
        image: "/images/blog2.webp",
        link: "https://codeforces.com/blog/entry/159724",
    },
    {
        id: 3,
        date: "Oct 15, 2025",
        title: "Why Your O(n²) Solution TLEs (And How to Think in Complexity)",
        image: "/images/blog3.png",
        link: "https://lnkd.in/p/ehttvyqJ",
    },
];

const techStack = [
    {
        category: "Frontend",
        icon: Code2,
        items: ["React.js", "Angular", "TypeScript"],
    },
    {
        category: "Mobile",
        icon: Smartphone,
        items: ["Flutter", "Dart"],
    },
    {
        category: "Styling",
        icon: Palette,
        items: ["Tailwind CSS", "Sass", "CSS"],
    },
    {
        category: "Backend",
        icon: Server,
        items: ["Node.js", "Express", "NestJS", "Spring Boot"],
    },
    {
        category: "Database",
        icon: Database,
        items: ["MongoDB", "PostgreSQL"],
    },
    {
        category: "Dev Tools",
        icon: Wrench,
        items: ["Git", "GitHub", "Docker"],
    },
];
const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#181717",
        link: "https://github.com/Sighassenk",
    },
    {
        id: 2,
        text: "Email",
        icon: "/icons/email.svg",
        bg: "#EA4335",
        link: "https://mail.google.com/mail/?view=cm&fs=1&to=khaldighassen17@gmail.com",
    },
    {
        id: 3,
        text: "CodeForces",
        icon: "/icons/codeforces.svg",
        bg: "#1F8ACB",
        link: "https://codeforces.com/profile/GhassenCC",
    },
    {
        id: 4,
        text: "LinkedIn",
        icon: "/icons/linkedin.svg",
        bg: "#05b6f6",
        link: "https://www.linkedin.com/in/ghassen-khaldi-1bb110326/",
    },
];

const photosLinks = [
    {
        id: 1,
        icon: "/icons/gicon1.svg",
        title: "Library",
    },
    {
        id: 2,
        icon: "/icons/gicon2.svg",
        title: "Memories",
    },
    {
        id: 3,
        icon: "/icons/file.svg",
        title: "Places",
    },
    {
        id: 4,
        icon: "/icons/gicon4.svg",
        title: "People",
    },
    {
        id: 5,
        icon: "/icons/gicon5.svg",
        title: "Favorites",
    },
];

const gallery = [
    { id: 1, img: "/images/people3.jpeg", categories: ["Favorites","People"] },
    { id: 9, img: "/images/gal3.jpeg", categories: ["Places"] },
    { id: 2, img: "/images/marathon.jpeg", categories: ["Favorites", "Memories"] },
    { id: 3, img: "/images/casual-me.jpeg", categories: ["Memories"] },

    { id: 4, img: "/images/gal3.jpg", categories: ["Places"] },
    { id: 5, img: "/images/people1.jpg", categories: ["People"] },
    { id: 6, img: "/images/people2.jpg", categories: ["People"] },
    { id: 7, img: "/images/people4.jpg", categories: ["People"] },
    { id: 8, img: "/images/gal1.jpg", categories: ["Places"] },
];
export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery,
    users,POPOVER_CONFIG
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        // ▶ Project 1
        {
            id: 5,
            name: "Skilled - AI Agent Skills Marketplace",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5",
            windowPosition: "top-[5vh] left-5",
            children: [
                {
                    id: 1,
                    name: "Skilled Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Skilled is a full-stack marketplace designed for discovering and exploring skills built for AI agents.",
                        "The platform brings together a modern marketplace experience, allowing users to browse and discover tools and capabilities that extend what AI agents can do.",
                        "Built with TanStack Start, it leverages server-side rendering, file-based routing, server functions, and efficient data fetching for a modern full-stack architecture.",
                        "It integrates Clerk for authentication and Firebase for backend services, alongside Tailwind CSS and Shadcn UI for a clean and responsive interface.",
                    ],
                },
                {
                    id: 2,
                    name: "GitHub",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Sighassenk/Skilled",
                    position: "top-10 right-20",
                },
                {
                    id: 3,
                    name: "skilled.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/skilled.png",
                },
            ],
        },

        // ▶ Project 2
        {
            id: 6,
            name: "AI Resume Analyzer",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 right-80",
            windowPosition: "top-[20vh] left-7",
            children: [
                {
                    id: 1,
                    name: "AI Resume Analyzer Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 right-10",
                    description: [
                        "AI Resume Analyzer is a smart tool that helps you perfect your resume with instant feedback.",
                        "Instead of guessing what recruiters want, you get AI-powered insights on keywords, formatting, and overall impact.",
                        "Think of it like having a career coach—pointing out strengths, fixing weaknesses, and boosting your chances of landing interviews.",
                        "It's built with Next.js and Tailwind, so it runs fast, looks professional, and works seamlessly on any device.",
                    ],
                },
                {
                    id: 2,
                    name: "ai-resume-analyzer",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Sighassenk/ai-resume-analyzer",
                    position: "top-20 left-20",
                },
                {
                    id: 4,
                    name: "ai-resume-analyzer.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 left-80",
                    imageUrl: "/images/project-2.png",
                },
                {
                    id: 5,
                    name: "Design.fig",
                    icon: "/images/plain.png",
                    kind: "file",
                    fileType: "fig",
                    href: "https://google.com",
                    position: "top-60 left-5",
                },
            ],
        },


        // ▶ Project 3
        {
            id: 7,
            name: "PrimeCode",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            windowPosition: "top-[33vh] left-13",
            children: [
                {
                    id: 1,
                    name: "PrimeCode Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "PrimeCode is a terminal-based AI coding agent that brings intelligent development assistance directly into your local projects.",
                        "Instead of switching between editors and AI chat interfaces, you can plan, explore, and build directly from your terminal.",
                        "Think of it like having an AI-powered development partner that understands your codebase, helps you plan solutions, and implements changes.",
                        "It's built with Bun, TypeScript, React, and OpenTUI, combining a modern terminal interface with AI-powered coding capabilities.",
                    ],
                },
                {
                    id: 2,
                    name: "primecode",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Sighassenk/primecode",
                    position: "top-10 right-20",
                },
                {
                    id: 3,
                    name: "primecode.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/primecode.png",
                },

            ],
        },

    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/images/ghassen.jpeg",
        },
        {
            id: 2,
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/images/casual-me.jpeg",
        },
        {
            id: 3,
            name: "conference-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/images/conference-me.jpeg",
        },
        {
            id: 4,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Meet the Developer Behind the Code",
            image: "/images/me.jpeg",
            description: [
                "Hey! I'm Ghassen, a Computer Science student and software engineer who enjoys turning ideas into functional, well-designed applications.\n",
                "I work with technologies like React, Angular, Node.js, Python, and C++, and I'm always exploring new things, from AI and machine learning to backend systems and cybersecurity.",
                "I enjoy solving problems, building things from scratch, and writing clean code that actually makes sense (and hopefully doesn't break at 2 AM).\n",
                "Outside of coding, you'll probably find me competing in programming challenges, experimenting with new technologies, or convincing myself that starting just one more project is a good idea.",
            ],
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            // you can add `href` if you want to open a hosted resume
            // href: "/your/resume/path.pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.jpeg",
        },
        {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.jpeg",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };