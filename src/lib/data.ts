export interface Project {
    id: string;
    title: string;
    description: string;
    image_url: string;
    tags: string[];
    github_url: string;
    demo_url: string;
    featured: boolean;
    sort_order: number;
}

export interface Certificate {
    id: string;
    name: string;
    institution: string;
    completion_date: string;
    image_url: string;
    pdf_url: string;
    category: string;
    sort_order: number;
}

export interface Profile {
    id: string;
    about_text: string;
    resume_url: string;
    hero_title: string;
    hero_subtitle: string;
}

export const mockProjects: Project[] = [
    {
        id: "1",
        title: "Sistema de Irrigação Inteligente com IoT",
        description: "Sistema embarcado para monitoramento e controle automático de irrigação usando ESP32, sensores de umidade do solo e comunicação MQTT com dashboard web em tempo real.",
        image_url: "",
        tags: ["ESP32", "MQTT", "IoT", "C/C++", "React", "Node.js"],
        github_url: "https://github.com/joaovictor",
        demo_url: "",
        featured: true,
        sort_order: 1,
    },
    {
        id: "2",
        title: "Classificador de Imagens com Deep Learning",
        description: "Modelo de visão computacional treinado com TensorFlow/Keras para classificação de defeitos em placas de circuito impresso (PCB), alcançando 96% de acurácia.",
        image_url: "",
        tags: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN"],
        github_url: "https://github.com/joaovictor",
        demo_url: "https://demo.example.com",
        featured: true,
        sort_order: 2,
    },
    {
        id: "3",
        title: "Firmware para Controle de Motor BLDC",
        description: "Desenvolvimento de firmware em C para controle de motor brushless DC com algoritmo FOC (Field Oriented Control) em microcontrolador STM32.",
        image_url: "",
        tags: ["STM32", "C", "FOC", "Embedded", "BLDC"],
        github_url: "https://github.com/joaovictor",
        demo_url: "",
        featured: false,
        sort_order: 3,
    },
    {
        id: "4",
        title: "Dashboard de Monitoramento Energético",
        description: "Aplicação web full-stack para monitoramento em tempo real do consumo energético residencial com gráficos interativos e alertas de consumo excessivo.",
        image_url: "",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Chart.js", "Tailwind"],
        github_url: "https://github.com/joaovictor",
        demo_url: "https://demo.example.com",
        featured: true,
        sort_order: 4,
    },
    {
        id: "5",
        title: "Chatbot com NLP para Atendimento",
        description: "Chatbot inteligente usando processamento de linguagem natural com spaCy e integração com API do WhatsApp para atendimento automatizado.",
        image_url: "",
        tags: ["Python", "NLP", "spaCy", "FastAPI", "WhatsApp API"],
        github_url: "https://github.com/joaovictor",
        demo_url: "",
        featured: false,
        sort_order: 5,
    },
    {
        id: "6",
        title: "Robô Seguidor de Linha Autônomo",
        description: "Projeto de robótica com Arduino para competições, utilizando sensores infravermelhos, controle PID e otimização de trajetória.",
        image_url: "",
        tags: ["Arduino", "C++", "PID", "Robótica", "Sensores IR"],
        github_url: "https://github.com/joaovictor",
        demo_url: "",
        featured: false,
        sort_order: 6,
    },
];

export const mockCertificates: Certificate[] = [
    {
        id: "1",
        name: "Machine Learning Specialization",
        institution: "Stanford University / Coursera",
        completion_date: "2025-06-15",
        image_url: "",
        pdf_url: "#",
        category: "ai",
        sort_order: 1,
    },
    {
        id: "2",
        name: "Embedded Systems - Shape the World",
        institution: "UT Austin / edX",
        completion_date: "2025-03-20",
        image_url: "",
        pdf_url: "#",
        category: "embedded",
        sort_order: 2,
    },
    {
        id: "3",
        name: "Full-Stack Web Development with React",
        institution: "HKUST / Coursera",
        completion_date: "2024-11-10",
        image_url: "",
        pdf_url: "#",
        category: "web",
        sort_order: 3,
    },
    {
        id: "4",
        name: "PCB Design & Electronics Manufacturing",
        institution: "Udemy",
        completion_date: "2024-08-05",
        image_url: "",
        pdf_url: "#",
        category: "hardware",
        sort_order: 4,
    },
    {
        id: "5",
        name: "Deep Learning Specialization",
        institution: "DeepLearning.AI / Coursera",
        completion_date: "2025-01-22",
        image_url: "",
        pdf_url: "#",
        category: "ai",
        sort_order: 5,
    },
];

export const mockProfile: Profile = {
    id: "1",
    about_text: "Sou graduando em Engenharia Elétrica pela Universidade Federal do Maranhão (UFMA), com forte atuação em desenvolvimento de software, inteligência artificial e sistemas embarcados. Atuo como membro da Insight Empresa Júnior, onde desenvolvo soluções tecnológicas inovadoras, e participo de projetos de Iniciação Científica focados em machine learning aplicado a problemas de engenharia. Minha paixão está na interseção entre hardware e software, criando soluções que conectam o mundo físico ao digital.",
    resume_url: "#",
    hero_title: "João Victor Serra Silva",
    hero_subtitle: "Electrical Engineering | AI & Embedded Systems Developer",
};

export const techStack = {
    hardware: {
        title: "Hardware & Embedded",
        icon: "cpu",
        items: [
            { name: "Arduino", icon: "⚡" },
            { name: "ESP32", icon: "📡" },
            { name: "STM32", icon: "🔧" },
            { name: "Raspberry Pi", icon: "🍓" },
            { name: "PCB Design", icon: "🔌" },
            { name: "FPGA", icon: "💎" },
        ],
    },
    software: {
        title: "Software Dev",
        icon: "code",
        items: [
            { name: "TypeScript", icon: "🔷" },
            { name: "Python", icon: "🐍" },
            { name: "C/C++", icon: "⚙️" },
            { name: "React/Next.js", icon: "⚛️" },
            { name: "Node.js", icon: "🟢" },
            { name: "PostgreSQL", icon: "🐘" },
        ],
    },
    ai: {
        title: "AI & Data Science",
        icon: "brain",
        items: [
            { name: "TensorFlow", icon: "🧠" },
            { name: "PyTorch", icon: "🔥" },
            { name: "OpenCV", icon: "👁️" },
            { name: "scikit-learn", icon: "📊" },
            { name: "NLP / LLMs", icon: "💬" },
            { name: "Pandas", icon: "🐼" },
        ],
    },
    tools: {
        title: "Ferramentas",
        icon: "wrench",
        items: [
            { name: "Git/GitHub", icon: "🔀" },
            { name: "Docker", icon: "🐳" },
            { name: "Linux", icon: "🐧" },
            { name: "VS Code", icon: "💻" },
            { name: "Figma", icon: "🎨" },
            { name: "MATLAB", icon: "📐" },
        ],
    },
};
