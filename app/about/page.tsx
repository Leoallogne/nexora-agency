import { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { GradientText } from "@/components/ui/GradientText";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
    title: "About Us - Nexora Digital",
    description: "Learn about Nexora Digital - a modern tech agency dedicated to building high-performance digital experiences for startups and businesses worldwide.",
};

export default function AboutPage() {
    const values = [
        {
            title: "Quality First",
            description: "We never compromise on code quality, design excellence, or user experience. Every project meets international standards.",
            icon: "⭐",
        },
        {
            title: "Clear Communication",
            description: "Transparency and regular updates keep you informed every step of the way. No surprises, just results.",
            icon: "💬",
        },
        {
            title: "Continuous Innovation",
            description: "We stay ahead of the curve, using cutting-edge technologies to give your business a competitive advantage.",
            icon: "🚀",
        },
        {
            title: "Results Driven",
            description: "Beautiful design means nothing without measurable business outcomes. We focus on metrics that matter.",
            icon: "📊",
        },
    ];

    const approach = [
        {
            title: "Modern Technology Stack",
            description: "We use proven, cutting-edge technologies like Next.js, React, and TypeScript to build fast, scalable applications.",
        },
        {
            title: "Business-Focused Solutions",
            description: "Every technical decision is made with your business goals in mind. We build solutions that drive growth.",
        },
        {
            title: "International Standards",
            description: "Our work meets global quality standards, ensuring your digital presence competes on a worldwide stage.",
        },
        {
            title: "Agile Development",
            description: "Flexible, iterative approach that adapts to your needs and delivers value continuously.",
        },
    ];

    return (
        <>
            {/* Hero */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/20 via-dark-jet to-dark-navy"></div>
                <div className="absolute top-20 left-10 w-96 h-96 bg-primary-purple/20 rounded-full blur-3xl animate-float"></div>

                <div className="container-custom relative z-10 text-center">
                    <Badge variant="outline" className="mb-6">ABOUT NEXORA DIGITAL</Badge>
                    <h1 className="text-5xl md:text-6xl font-bold font-display mb-6">
                        Building <GradientText>Digital Excellence</GradientText>
                        <br />Since Day One
                    </h1>
                    <p className="text-xl text-light-soft/70 max-w-3xl mx-auto">
                        We're not just developers — we're your strategic partners in digital transformation.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <Section className="bg-dark-jet">
                <div className="max-w-4xl mx-auto">
                    <Card variant="gradient" className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                            Our <GradientText>Mission</GradientText>
                        </h2>
                        <p className="text-xl text-light-soft/80 leading-relaxed mb-6">
                            At Nexora Digital, our mission is to empower startups and modern businesses
                            with world-class digital solutions that drive growth, enhance user experiences,
                            and create lasting competitive advantages.
                        </p>
                        <p className="text-lg text-light-soft/70 leading-relaxed">
                            We believe exceptional digital experiences shouldn't be limited to fortune 500 companies.
                            Every business deserves access to premium web development that combines cutting-edge
                            technology with strategic thinking.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Who We Are */}
            <Section className="bg-gradient-to-b from-dark-jet to-dark-navy">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Who <GradientText>We Are</GradientText>
                    </h2>
                    <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
                        A team of passionate experts dedicated to digital excellence
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card variant="glass">
                            <div className="text-4xl mb-4">🎯</div>
                            <h3 className="text-2xl font-bold text-white mb-3">Strategic Thinkers</h3>
                            <p className="text-light-soft/70">
                                We don't just write code — we solve business problems. Every solution
                                is designed with your goals, users, and growth in mind.
                            </p>
                        </Card>

                        <Card variant="glass">
                            <div className="text-4xl mb-4">💎</div>
                            <h3 className="text-2xl font-bold text-white mb-3">Quality Obsessed</h3>
                            <p className="text-light-soft/70">
                                From pixel-perfect designs to clean, maintainable code, we obsess
                                over details so you don't have to.
                            </p>
                        </Card>

                        <Card variant="glass">
                            <div className="text-4xl mb-4">🌍</div>
                            <h3 className="text-2xl font-bold text-white mb-3">Globally Minded</h3>
                            <p className="text-light-soft/70">
                                Working with clients worldwide, we understand diverse markets and
                                deliver solutions that work across cultures and time zones.
                            </p>
                        </Card>

                        <Card variant="glass">
                            <div className="text-4xl mb-4">⚡</div>
                            <h3 className="text-2xl font-bold text-white mb-3">Fast & Reliable</h3>
                            <p className="text-light-soft/70">
                                Efficient processes and clear communication mean projects delivered
                                on time, on budget, and beyond expectations.
                            </p>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Our Values */}
            <Section className="bg-dark-navy">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Our <GradientText>Values</GradientText>
                    </h2>
                    <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
                        The principles that guide everything we do
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {values.map((value, index) => (
                        <div key={index} className="flex gap-6">
                            <div className="text-5xl flex-shrink-0">{value.icon}</div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                                <p className="text-light-soft/70 text-lg">{value.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Our Approach */}
            <Section className="bg-gradient-to-b from-dark-navy to-dark-jet">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Our <GradientText>Approach</GradientText>
                    </h2>
                    <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
                        How we deliver exceptional results consistently
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {approach.map((item, index) => (
                        <Card key={index} variant="glass">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-purple to-primary-cyan flex items-center justify-center flex-shrink-0 text-xl font-bold">
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                                    <p className="text-light-soft/70">{item.description}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Why Choose Us */}
            <Section className="bg-dark-jet">
                <Card variant="gradient" className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                        Why <GradientText>International Clients</GradientText> Choose Us
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8 text-left mb-8">
                        <div>
                            <div className="text-3xl font-bold gradient-text mb-2">98%</div>
                            <div className="text-light-soft/60">Client Satisfaction</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold gradient-text mb-2">On-Time</div>
                            <div className="text-light-soft/60">Project Delivery</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
                            <div className="text-light-soft/60">Support Available</div>
                        </div>
                    </div>
                    <p className="text-light-soft/70 text-lg mb-8">
                        We combine technical expertise with business acumen to deliver solutions
                        that don't just look good — they drive measurable results and business growth.
                    </p>
                    <Button href="/contact" size="lg" variant="primary">
                        Work With Us
                    </Button>
                </Card>
            </Section>

            {/* CTA */}
            <Section className="bg-gradient-to-b from-dark-jet to-dark-navy">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                        Ready to <GradientText>Transform</GradientText> Your Business?
                    </h2>
                    <p className="text-light-soft/70 text-xl mb-8">
                        Let's discuss how we can help you achieve your digital goals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button href="/contact" size="lg" variant="primary">
                            Get in Touch
                        </Button>
                        <Button href="/portfolio" size="lg" variant="outline">
                            See Our Work
                        </Button>
                    </div>
                </div>
            </Section>
        </>
    );
}
