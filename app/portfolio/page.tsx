import { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { GradientText } from "@/components/ui/GradientText";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
    title: "Portfolio - Nexora Digital",
    description: "Explore our portfolio of successful web development projects. Real results for SaaS startups, tech companies, and modern businesses worldwide.",
};

export default function PortfolioPage() {
    const categories = ["All", "SaaS", "E-Commerce", "Corporate", "Healthcare", "FinTech"];

    const projects = [
        {
            title: "CloudFlow Analytics",
            category: "SaaS",
            description: "A modern analytics platform for tracking business metrics and KPIs in real-time.",
            challenge: "Build a data visualization platform that handles millions of data points while maintaining real-time performance.",
            solution: "Implemented efficient data streaming with WebSockets, optimized rendering with React virtualization, and created an intuitive dashboard UI.",
            results: [
                "99.9% uptime since launch",
                "Handle 10M+ data points daily",
                "2.5s average page load time",
                "4.8/5 user satisfaction rating"
            ],
            tech: ["Next.js", "TypeScript", "D3.js", "WebSocket", "PostgreSQL", "AWS"],
            image: "📊",
            liveUrl: "#",
            caseStudyUrl: "#",
        },
        {
            title: "Luxe Commerce",
            category: "E-Commerce",
            description: "Premium e-commerce platform for luxury fashion brands with seamless checkout experience.",
            challenge: "Create a high-converting e-commerce experience that reflects luxury brand values while ensuring fast performance.",
            solution: "Built with Next.js for optimal performance, integrated Stripe for secure payments, and implemented advanced filtering and search.",
            results: [
                "240% increase in conversions",
                "65% faster page load times",
                "85% mobile conversion rate",
                "$2.4M revenue in first quarter"
            ],
            tech: ["Next.js", "Shopify", "Stripe", "Tailwind CSS", "Vercel"],
            image: "👗",
            liveUrl: "#",
            caseStudyUrl: "#",
        },
        {
            title: "MediCare Portal",
            category: "Healthcare",
            description: "HIPAA-compliant patient management system with telemedicine capabilities.",
            challenge: "Build a secure, compliant healthcare platform with video consultation and patient data management.",
            solution: "Implemented end-to-end encryption, integrated WebRTC for video calls, and created an intuitive patient/doctor interface.",
            results: [
                "HIPAA compliant certification",
                "10,000+ consultations monthly",
                "95% patient satisfaction",
                "Zero security incidents"
            ],
            tech: ["Next.js", "Node.js", "WebRTC", "PostgreSQL", "AWS", "HIPAA"],
            image: "🏥",
            liveUrl: "#",
            caseStudyUrl: "#",
        },
        {
            title: "FinVest Dashboard",
            category: "FinTech",
            description: "Real-time investment tracking and portfolio management platform for modern investors.",
            challenge: "Create a financial dashboard with real-time market data, complex calculations, and secure transaction handling.",
            solution: "Developed with real-time data streaming, advanced charting, and bank-grade security protocols.",
            results: [
                "$50M assets under management",
                "15,000+ active users",
                "Real-time data latency <100ms",
                "SOC 2 Type II certified"
            ],
            tech: ["React", "Node.js", "Chart.js", "Redis", "MongoDB", "Plaid API"],
            image: "💰",
            liveUrl: "#",
            caseStudyUrl: "#",
        },
        {
            title: "TechCorp Global",
            category: "Corporate",
            description: "Enterprise website for international tech corporation with multi-language support.",
            challenge: "Build a scalable corporate website supporting 12 languages with a complex content management system.",
            solution: "Implemented headless CMS architecture with Next.js internationalization and dynamic content delivery.",
            results: [
                "500K+ monthly visitors",
                "12 languages supported",
                "98 PageSpeed score",
                "40% increase in leads"
            ],
            tech: ["Next.js", "Contentful", "i18n", "TypeScript", "Vercel Edge"],
            image: "🌐",
            liveUrl: "#",
            caseStudyUrl: "#",
        },
        {
            title: "StartupLab Platform",
            category: "SaaS",
            description: "All-in-one platform for startup founders to manage projects, team, and funding rounds.",
            challenge: "Create a comprehensive platform that consolidates multiple startup management tools into one seamless experience.",
            solution: "Built modular architecture with integrated project management, CRM, and investor relations features.",
            results: [
                "1,200+ startup customers",
                "$5M in funding tracked",
                "4.9/5 customer rating",
                "Featured in TechCrunch"
            ],
            tech: ["Next.js", "Prisma", "Planet Scale", "Stripe", "Vercel"],
            image: "🚀",
            liveUrl: "#",
            caseStudyUrl: "#",
        },
    ];

    return (
        <>
            {/* Hero */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-cyan/20 via-dark-jet to-dark-navy"></div>
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-purple/20 rounded-full blur-3xl animate-float"></div>

                <div className="container-custom relative z-10 text-center">
                    <Badge variant="outline" className="mb-6">OUR PORTFOLIO</Badge>
                    <h1 className="text-5xl md:text-6xl font-bold font-display mb-6">
                        Real <GradientText>Results</GradientText> for
                        <br />Real Businesses
                    </h1>
                    <p className="text-xl text-light-soft/70 max-w-3xl mx-auto">
                        Explore our portfolio of successful projects that transformed businesses
                        and delivered measurable results.
                    </p>
                </div>
            </section>

            {/* Category Filter */}
            <Section className="bg-dark-jet pt-12 pb-8">
                <div className="flex flex-wrap justify-center gap-3">
                    {categories.map((category) => (
                        <Badge key={category} variant="outline" className="cursor-pointer hover:bg-primary-purple/20 transition-colors">
                            {category}
                        </Badge>
                    ))}
                </div>
            </Section>

            {/* Projects Grid */}
            <Section className="bg-dark-jet pt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <Card key={index} variant="gradient" className="group flex flex-col">
                            {/* Project Preview */}
                            <div className="aspect-video bg-gradient-to-br from-primary-purple/20 to-primary-cyan/20 rounded-lg mb-6 flex items-center justify-center text-8xl group-hover:scale-105 transition-transform">
                                {project.image}
                            </div>

                            {/* Project Info */}
                            <div className="flex-1">
                                <div className="flex items-start justify-between mb-3">
                                    <Badge variant="primary">{project.category}</Badge>
                                    <div className="flex gap-2">
                                        <a href={project.liveUrl} className="text-light-soft/60 hover:text-primary-blue transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-light-soft/70 mb-4">{project.description}</p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((tech, i) => (
                                        <Badge key={i} variant="outline" className="text-xs">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>

                                {/* Key Results */}
                                <div className="mb-4">
                                    <h4 className="text-sm font-semibold text-light-soft/50 mb-2">KEY RESULTS</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {project.results.slice(0, 2).map((result, i) => (
                                            <div key={i} className="text-sm text-light-soft/70 flex items-start gap-2">
                                                <span className="text-primary-cyan">✓</span>
                                                <span>{result}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <Button href={`/portfolio/${project.title.toLowerCase().replace(/\s+/g, '-')}`} variant="ghost" className="w-full group">
                                    <span>View Full Case Study</span>
                                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Stats */}
            <Section className="bg-gradient-to-b from-dark-jet to-dark-navy">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-5xl font-bold gradient-text mb-2">100+</div>
                        <div className="text-light-soft/60">Projects Delivered</div>
                    </div>
                    <div>
                        <div className="text-5xl font-bold gradient-text mb-2">50+</div>
                        <div className="text-light-soft/60">Happy Clients</div>
                    </div>
                    <div>
                        <div className="text-5xl font-bold gradient-text mb-2">98%</div>
                        <div className="text-light-soft/60">Satisfaction Rate</div>
                    </div>
                    <div>
                        <div className="text-5xl font-bold gradient-text mb-2">24/7</div>
                        <div className="text-light-soft/60">Global Support</div>
                    </div>
                </div>
            </Section>

            {/* CTA */}
            <Section className="bg-dark-navy">
                <Card variant="gradient" className="text-center max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                        Want Results Like <GradientText>These</GradientText>?
                    </h2>
                    <p className="text-light-soft/70 text-xl mb-8 max-w-2xl mx-auto">
                        Let's build something amazing together. Get a free consultation and proposal.
                    </p>
                    <Button href="/contact" size="lg" variant="primary">
                        Start Your Project
                    </Button>
                </Card>
            </Section>
        </>
    );
}
