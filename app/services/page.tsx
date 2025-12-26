import { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { GradientText } from "@/components/ui/GradientText";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
    title: "Our Services - Nexora Digital",
    description: "Comprehensive web development services for startups and modern businesses. From SaaS platforms to corporate websites, we deliver world-class digital solutions.",
};

export default function ServicesPage() {
    const services = [
        {
            title: "Corporate & Business Website Development",
            description: "Create a powerful online presence with custom websites that reflect your brand's professionalism and drive business growth.",
            features: [
                "Custom design tailored to your brand",
                "Responsive across all devices",
                "CMS integration for easy updates",
                "SEO optimized from day one",
                "Analytics and tracking setup",
            ],
            tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Headless CMS"],
            timeline: "4-8 weeks",
            icon: "🏢",
        },
        {
            title: "SaaS / Startup Landing Page",
            description: "Conversion-focused landing pages designed to turn visitors into customers and investors into believers.",
            features: [
                "High-conversion focused design",
                "A/B testing ready",
                "Fast loading performance",
                "Lead capture integration",
                "Analytics dashboard",
            ],
            tech: ["Next.js", "Framer Motion", "Stripe", "Analytics", "Email Marketing"],
            timeline: "2-4 weeks",
            icon: "🚀",
        },
        {
            title: "Website Revamp & Modernization",
            description: "Transform your outdated website into a modern, high-performing digital experience that engages users and drives conversions.",
            features: [
                "Performance audit and optimization",
                "Modern UI/UX redesign",
                "Code refactoring and cleanup",
                "Mobile responsiveness",
                "Security updates",
            ],
            tech: ["React", "Next.js", "Performance Tools", "Modern CSS", "Webpack"],
            timeline: "3-6 weeks",
            icon: "✨",
        },
        {
            title: "High-Performance Optimization",
            description: "Make your website lightning fast with expert optimization that improves user experience and search rankings.",
            features: [
                "Core Web Vitals optimization",
                "Image and asset optimization",
                "Code splitting and lazy loading",
                "CDN setup and configuration",
                "Performance monitoring",
            ],
            tech: ["Lighthouse", "WebPageTest", "CDN", "Image Optimization", "Caching"],
            timeline: "1-3 weeks",
            icon: "⚡",
        },
        {
            title: "SEO Ready Web Architecture",
            description: "Build websites that rank higher with SEO-first architecture, technical optimization, and best practices.",
            features: [
                "Semantic HTML structure",
                "Meta tags and Open Graph",
                "Structured data (Schema.org)",
                "XML sitemap generation",
                "Robots.txt optimization",
            ],
            tech: ["Next.js SEO", "Schema.org", "Google Analytics", "Search Console", "Performance"],
            timeline: "2-4 weeks",
            icon: "📈",
        },
    ];

    const processSteps = [
        {
            step: "1",
            title: "Discovery & Strategy",
            description: "We dive deep into understanding your business goals, target audience, and competitive landscape.",
        },
        {
            step: "2",
            title: "Design & Planning",
            description: "Creating wireframes, mockups, and a detailed technical roadmap for your project.",
        },
        {
            step: "3",
            title: "Development",
            description: "Building your solution with clean code, modern technologies, and best practices.",
        },
        {
            step: "4",
            title: "Testing & Launch",
            description: "Rigorous testing, performance optimization, and smooth deployment to production.",
        },
        {
            step: "5",
            title: "Support & Growth",
            description: "Ongoing maintenance, updates, and continuous improvement based on data.",
        },
    ];

    return (
        <>
            {/* Hero */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-purple/20 via-dark-jet to-dark-navy"></div>
                <div className="absolute top-20 right-10 w-96 h-96 bg-primary-blue/20 rounded-full blur-3xl animate-float"></div>

                <div className="container-custom relative z-10 text-center">
                    <Badge variant="outline" className="mb-6">OUR SERVICES</Badge>
                    <h1 className="text-5xl md:text-6xl font-bold font-display mb-6">
                        Premium <GradientText>Digital Solutions</GradientText>
                        <br />For Modern Businesses
                    </h1>
                    <p className="text-xl text-light-soft/70 max-w-3xl mx-auto">
                        From startup MVPs to enterprise platforms, we deliver world-class web solutions
                        that drive growth and exceed expectations.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <Section className="bg-dark-jet">
                <div className="space-y-12">
                    {services.map((service, index) => (
                        <Card key={index} variant="glass" className="group">
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="md:col-span-2">
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="text-5xl group-hover:scale-110 transition-transform">
                                            {service.icon}
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-bold text-white mb-2">{service.title}</h2>
                                            <p className="text-light-soft/70 text-lg">{service.description}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-6">
                                        {service.features.map((feature, i) => (
                                            <div key={i} className="flex items-start gap-3">
                                                <svg className="w-5 h-5 text-primary-cyan mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-light-soft/80">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-sm font-semibold text-light-soft/50 mb-3">TECH STACK</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {service.tech.map((tech, i) => (
                                                <Badge key={i} variant="primary">
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-light-soft/50 mb-2">TIMELINE</h4>
                                        <p className="text-light-soft/80">{service.timeline}</p>
                                    </div>

                                    <Button href="/contact" variant="outline" className="w-full">
                                        Get Started
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Process */}
            <Section className="bg-gradient-to-b from-dark-jet to-dark-navy">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Our <GradientText>Process</GradientText>
                    </h2>
                    <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
                        A proven methodology that delivers excellence every time
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {processSteps.map((item, index) => (
                        <div key={index} className="relative">
                            <Card variant="glass" className="text-center h-full">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-purple to-primary-cyan flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                                <p className="text-light-soft/60 text-sm">{item.description}</p>
                            </Card>
                            {index < processSteps.length - 1 && (
                                <div className="hidden md:block absolute top-8 -right-3 text-primary-cyan">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </Section>

            {/* CTA */}
            <Section className="bg-dark-navy">
                <Card variant="gradient" className="text-center max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                        Ready to <GradientText>Get Started</GradientText>?
                    </h2>
                    <p className="text-light-soft/70 text-xl mb-8 max-w-2xl mx-auto">
                        Let's discuss your project and create a custom solution that drives results.
                    </p>
                    <Button href="/contact" size="lg" variant="primary">
                        Get Free Consultation
                    </Button>
                </Card>
            </Section>
        </>
    );
}
