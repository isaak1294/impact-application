export type Profile = {
    pageTitle?: string
    intro: string
    resumeBullets?: string[]
    skills?: string[]
    cta?: { label: string; link: string }
    requiredTags?: string[]
    tagWeights?: Record<string, number>
}

export const PROFILE: Profile = {
    pageTitle: 'Impact.com Application',
    intro:
        'My experience relevant to Impact.com: scalable stateful systems, partner-facing UI polish, and measurable outcomes.',
    skills: ['Vue 3', 'TypeScript', 'UX', 'Express', 'Postgres', 'Observability'],
    resumeBullets: [
        'Shipped resilient stateful services with clear SLIs/SLOs and dashboards',
        'Built clean partner-facing UIs with accessibility, performance budgets, and analytics',
        'Delivered data pipelines and RAG-backed search features with evaluation harnesses'
    ],
    cta: { label: 'Usual Portfolio', link: 'https://jimmer.dev' },
    requiredTags: [],
    tagWeights: { vue: 1.6, typescript: 1.2, express: 1.2, postgres: 1.4, ui: 1.3, product: 1.1 }
}
