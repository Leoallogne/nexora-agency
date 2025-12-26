import { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { GradientText } from "@/components/ui/GradientText";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
    title: "Contact Us - Nexora Digital",
    description: "Get in touch with Nexora Digital for a free consultation. Let's discuss your project and build something amazing together.",
};

export default function ContactPage() {
    const contactMethods = [
        {
            icon: "📧",
            title: "Email Us",
            value: "hello@nexoradigital.com",
            description: "For general inquiries and project discussions",
            href: "mailto:hello@nexoradigital.com",
        },
        {
            icon: "💬",
            title: "WhatsApp",
            value: "+1 (234) 567-890",
            description: "Quick questions and instant support",
            href: "https://wa.me/1234567890",
        },
        {
            icon: "📱",
            title: "Telegram",
            value: "@NexoraDigital",
            description: "Project updates and communication",
            href: "https://t.me/NexoraDigital",
        },
    ];

    const faqs = [
        {
            q: "What's your typical response time?",
            a: "We respond to all inquiries within 24 hours on business days, often much sooner.",
        },
        {
            q: "Do you work with international clients?",
            a: "Absolutely! We work with clients worldwide and have experience across different time zones and markets.",
        },
        {
            q: "What information should I include in my inquiry?",
            a: "Tell us about your business, project goals, timeline, and budget. The more details, the better we can help.",
        },
        {
            q: "Do you offer free consultations?",
            a: "Yes! Initial consultations are always free. We'll discuss your needs and provide recommendations.",
        },
    ];

    return (
        <>
            {/* Hero */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-purple/20 via-dark-jet to-dark-navy"></div>
                <div className="absolute top-20 right-10 w-96 h-96 bg-primary-cyan/20 rounded-full blur-3xl animate-float"></div>

                <div className="container-custom relative z-10 text-center">
                    <Badge variant="outline" className="mb-6">LET'S TALK</Badge>
                    <h1 className="text-5xl md:text-6xl font-bold font-display mb-6">
                        Let's Build Something <GradientText>Great Together</GradientText>
                    </h1>
                    <p className="text-xl text-light-soft/70 max-w-3xl mx-auto">
                        Ready to transform your digital presence? Get a free consultation and
                        custom proposal tailored to your business goals.
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <Section className="bg-dark-jet">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <Card variant="glass">
                            <h2 className="text-3xl font-bold font-display mb-2">
                                Get Your <GradientText>Free Proposal</GradientText>
                            </h2>
                            <p className="text-light-soft/60 mb-8">
                                Fill out the form below and we'll get back to you with a custom proposal
                                and timeline for your project.
                            </p>
                            <ContactForm />
                        </Card>
                    </div>

                    {/* Contact Methods */}
                    <div className="space-y-6">
                        <Card variant="gradient">
                            <h3 className="text-xl font-bold text-white mb-2">Prefer Direct Contact?</h3>
                            <p className="text-light-soft/70 text-sm mb-6">
                                Reach out through your preferred channel
                            </p>

                            <div className="space-y-4">
                                {contactMethods.map((method, index) => (
                                    <a
                                        key={index}
                                        href={method.href}
                                        className="block p-4 rounded-lg glass hover:bg-primary-purple/10 transition-colors"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="text-3xl">{method.icon}</div>
                                            <div className="flex-1">
                                                <div className="font-semibold text-white mb-1">{method.title}</div>
                                                <div className="text-primary-cyan text-sm mb-1">{method.value}</div>
                                                <div className="text-light-soft/50 text-xs">{method.description}</div>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </Card>

                        {/* Response Time */}
                        <Card variant="glass">
                            <h3 className="text-lg font-bold text-white mb-4">What to Expect</h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start gap-3">
                                    <span className="text-primary-cyan">⚡</span>
                                    <span className="text-light-soft/70">Response within 24 hours</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-primary-cyan">💰</span>
                                    <span className="text-light-soft/70">Free consultation & proposal</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-primary-cyan">📊</span>
                                    <span className="text-light-soft/70">Custom timeline & pricing</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-primary-cyan">🌍</span>
                                    <span className="text-light-soft/70">Available worldwide</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* FAQs */}
            <Section className="bg-gradient-to-b from-dark-jet to-dark-navy">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Common <GradientText>Questions</GradientText>
                    </h2>
                    <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
                        Quick answers to questions you might have
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {faqs.map((faq, index) => (
                        <Card key={index} variant="glass">
                            <h3 className="text-lg font-semibold text-white mb-3">{faq.q}</h3>
                            <p className="text-light-soft/70">{faq.a}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Location & Availability */}
            <Section className="bg-dark-navy">
                <Card variant="gradient" className="text-center max-w-4xl mx-auto">
                    <div className="text-5xl mb-6">🌍</div>
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                        <GradientText>Global</GradientText> Reach, Local Touch
                    </h2>
                    <p className="text-light-soft/70 text-lg mb-6 max-w-2xl mx-auto">
                        Based in [Your Location], serving clients worldwide.
                        We're experienced in working across time zones and delivering projects for
                        international businesses.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 text-light-soft/60">
                        <span>🇺🇸 United States</span>
                        <span>•</span>
                        <span>🇬🇧 United Kingdom</span>
                        <span>•</span>
                        <span>🇪🇺 Europe</span>
                        <span>•</span>
                        <span>🇦🇺 Australia</span>
                        <span>•</span>
                        <span>🌏 Asia Pacific</span>
                    </div>
                </Card>
            </Section>

            {/* Final CTA */}
            <Section className="bg-gradient-to-b from-dark-navy to-dark-jet">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                        Ready When <GradientText>You Are</GradientText>
                    </h2>
                    <p className="text-light-soft/70 text-lg mb transition-all">
                        No pressure, no obligations. Just a friendly conversation about your goals
                        and how we can help you achieve them.
                    </p>
                </div>
            </Section>
        </>
    );
}
