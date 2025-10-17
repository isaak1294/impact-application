// src/data/projects.ts
export type Project = {
    id: string
    title: string
    summary: string
    tags: string[]
    impact?: number
    featured?: boolean
    thumb?: string
    links?: { label: string; href: string }[]
    bullets?: string[]
    order?: number       // ← new
}


export const projects: Project[] = [
    {
        id: 'nasa-asteroid-sim',
        title: 'NASA Hackathon Asteroid Simulator',
        summary:
            'Simulate asteroid launches and assess environmental impact in a 3D web experience.',
        tags: ['threejs', 'react', 'webgl', 'simulation', 'ui', 'product'],
        impact: 5,
        featured: true,
        thumb: '/images/globe.png',
        links: [{ label: 'Live Site', href: 'https://asteroid.jimmer.dev' }],
        bullets: [
            'Built real-time 3D visualization and trajectory rendering in the browser',
            'Structured scene graph and animation loop for stable 60 FPS on mid-range devices',
            'Designed minimal, accessible UI to adjust scenario parameters quickly'
        ],
        order: 0
    },

    {
        id: 'rag-quiz-generator',
        title: 'RAG Quiz Generator',
        summary:
            'Upload course materials, build a FAISS index, and generate tailored study quizzes.',
        tags: ['rag', 'faiss', 'langchain', 'langsmith', 'llm', 'typescript', 'ui', 'product'],
        impact: 5,
        featured: true,
        thumb: '/images/quiz.png',
        links: [{ label: 'GitHub', href: 'https://github.com/aleksial/mathine-hackathon' }],
        bullets: [
            'Chunked and embedded heterogeneous course files for high-recall retrieval',
            'Plug-and-play LLM selection with consistent prompt interfaces',
            'Unit-level quiz generation and configurable difficulty for exam prep'
        ],
        order: 1
    },

    {
        id: 'comfortzone-app',
        title: 'Comfortzone App',
        summary:
            'Social app that nudges people into fun, real-world challenges; mobile frontend + web backend.',
        tags: ['react-native', 'express', 'node', 'postgres', 'prisma', 'mobile', 'social', 'product', 'ui'],
        impact: 5,
        featured: true,
        thumb: '/images/comfort.png',
        links: [{ label: 'Live Site', href: 'https://comfortzone-sigma.vercel.app/' }],
        bullets: [
            'Designed challenge calendar, messaging, and analytics flows',
            'JWT auth and role-based access; audit logs for key actions',
            'API endpoints optimized with indices and pagination for low latency'
        ]
    },
]
