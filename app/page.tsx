import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";
import { TechStack } from "@/components/ui/TechStack";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export default function Home() {
  const services = [
    {
      title: "Corporate & Business Websites",
      description: "Professional, scalable websites that elevate your brand and drive business growth.",
      icon: "🏢",
    },
    {
      title: "SaaS & Startup Landing Pages",
      description: "Conversion-optimized pages designed to turn visitors into customers.",
      icon: "🚀",
    },
    {
      title: "Website Revamp & Modernization",
      description: "Transform outdated websites into modern, high-performing digital experiences.",
      icon: "✨",
    },
    {
      title: "High-Performance Optimization",
      description: "Lightning-fast load times and exceptional user experiences that rank higher.",
      icon: "⚡",
    },
    {
      title: "SEO Ready Architecture",
      description: "Built from the ground up for search engine visibility and organic growth.",
      icon: "📈",
    },
  ];

  const projects = [
    {
      title: "FinTech Dashboard",
      description: "Modern SaaS platform for financial analytics",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      category: "SaaS",
    },
    {
      title: "E-Commerce Platform",
      description: "High-converting online store with seamless UX",
      tech: ["React", "Node.js", "Stripe"],
      category: "E-Commerce",
    },
    {
      title: "Healthcare Portal",
      description: "HIPAA-compliant patient management system",
      tech: ["Next.js", "PostgreSQL", "AWS"],
      category: "Healthcare",
    },
  ];

  const whyChooseUs = [
    {
      title: "World-Class Quality",
      description: "Enterprise-grade code and design standards on every project.",
      icon: "⭐",
    },
    {
      title: "Lightning Fast Delivery",
      description: "Efficient processes that deliver premium results on schedule.",
      icon: "⚡",
    },
    {
      title: "International Standards",
      description: "Proven methodologies trusted by global companies.",
      icon: "🌍",
    },
    {
      title: "Future-Proof Tech",
      description: "Modern stack that scales with your business growth.",
      icon: "🚀",
    },
  ];

  const testimonials = [
    {
      quote: "Nexora Digital transformed our outdated website into a modern powerhouse. Conversions increased by 240% in the first quarter.",
      author: "Sarah Chen",
      role: "CEO, TechFlow Inc.",
    },
    {
      quote: "Professional, fast, and incredibly talented. They understood our vision and delivered beyond expectations.",
      author: "Michael Roberts",
      role: "Founder, StartupLab",
    },
    {
      quote: "The best investment we made for our business. Their expertise in SaaS development is unmatched.",
      author: "Emily Watson",
      role: "CTO, DataVerse",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 animated-gradient opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-jet/50 to-dark-jet"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-purple/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

        {/* Content */}
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 animate-fade-in">
              <Badge variant="outline" className="text-sm">
                PREMIUM DIGITAL AGENCY
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 animate-slide-up">
              Building <GradientText>High-Performance</GradientText>
              <br />
              Digital Experiences
            </h1>

            <p className="text-xl md:text-2xl text-light-soft/70 mb-12 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Nexora Digital helps startups and modern businesses build fast, scalable,
              and conversion-driven websites using world-class technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Button href="/contact" size="lg" variant="primary">
                Get Proposal
              </Button>
              <Button href="/portfolio" size="lg" variant="outline">
                View Our Work
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 flex flex-wrap justify-center gap-8 text-light-soft/50 text-sm animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-2">
                <span className="text-primary-cyan text-2xl">✓</span>
                <span>100+ Projects Delivered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary-cyan text-2xl">✓</span>
                <span>50+ Happy Clients</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary-cyan text-2xl">✓</span>
                <span>98% Satisfaction Rate</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-light-soft/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Preview */}
      <Section className="bg-gradient-to-b from-dark-jet to-dark-navy">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Our <GradientText>Services</GradientText>
          </h2>
          <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions tailored for modern businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} variant="glass" className="group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
              <p className="text-light-soft/60 mb-4">{service.description}</p>
              <a href="/services" className="text-primary-blue hover:text-primary-cyan transition-colors inline-flex items-center gap-2">
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/services" variant="outline" size="lg">
            View All Services
          </Button>
        </div>
      </Section>

      {/* Tech Stack */}
      <Section className="bg-dark-navy">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Built with <GradientText>World-Class</GradientText> Technology
          </h2>
          <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
            We use cutting-edge tools and frameworks trusted by industry leaders
          </p>
        </div>

        <TechStack />
      </Section>

      {/* Stats with Animated Counters */}
      <Section className="bg-gradient-to-b from-dark-navy to-dark-jet">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="group">
            <div className="text-5xl md:text-6xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
              <AnimatedCounter end={100} suffix="+" />
            </div>
            <div className="text-light-soft/60">Projects Delivered</div>
          </div>
          <div className="group">
            <div className="text-5xl md:text-6xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
              <AnimatedCounter end={50} suffix="+" />
            </div>
            <div className="text-light-soft/60">Happy Clients</div>
          </div>
          <div className="group">
            <div className="text-5xl md:text-6xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
              <AnimatedCounter end={98} suffix="%" />
            </div>
            <div className="text-light-soft/60">Satisfaction Rate</div>
          </div>
          <div className="group">
            <div className="text-5xl md:text-6xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
              <AnimatedCounter end={24} suffix="/7" />
            </div>
            <div className="text-light-soft/60">Support Available</div>
          </div>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section className="bg-dark-jet">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Featured <GradientText>Work</GradientText>
          </h2>
          <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
            Real results for real businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} variant="gradient" className="group">
              <div className="aspect-video bg-gradient-to-br from-primary-purple/20 to-primary-cyan/20 rounded-lg mb-4 flex items-center justify-center text-6xl">
                📱
              </div>
              <Badge variant="primary" className="mb-3">
                {project.category}
              </Badge>
              <h3 className="text-2xl font-semibold mb-2 text-white">{project.title}</h3>
              <p className="text-light-soft/60 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <Badge key={i} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
              <a href="/portfolio" className="text-primary-cyan hover:text-primary-blue transition-colors inline-flex items-center gap-2">
                View Case Study
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/portfolio" variant="primary" size="lg">
            View Full Portfolio
          </Button>
        </div>
      </Section>

      {/* Why Choose Nexora */}
      <Section className="bg-gradient-to-b from-dark-navy to-dark-jet">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Why Choose <GradientText>Nexora Digital</GradientText>
          </h2>
          <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
            We don't just build websites — we build digital experiences that drive results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {whyChooseUs.map((item, index) => (
            <div key={index} className="flex gap-4">
              <div className="text-4xl flex-shrink-0">{item.icon}</div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-light-soft/60">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-dark-jet">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Client <GradientText>Success Stories</GradientText>
          </h2>
          <p className="text-light-soft/60 text-lg max-w-2xl mx-auto">
            Don't just take our word for it
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} variant="glass">
              <div className="text-primary-purple text-4xl mb-4">"</div>
              <p className="text-light-soft/80 mb-6 italic">{testimonial.quote}</p>
              <div className="border-t border-light-soft/10 pt-4">
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-light-soft/50 text-sm">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-gradient-to-b from-dark-jet to-dark-navy">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-premium opacity-20 blur-3xl"></div>
            <Card variant="gradient" className="relative">
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                Ready to Build Something <GradientText>Amazing</GradientText>?
              </h2>
              <p className="text-light-soft/70 text-xl mb-8 max-w-2xl mx-auto">
                Let's turn your vision into a high-performing digital reality.
                Get a free consultation and proposal today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/contact" size="lg" variant="primary">
                  Get Free Proposal
                </Button>
                <Button href="/about" size="lg" variant="ghost">
                  Learn About Us
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-4 text-light-soft/50 text-sm">
                <span>⚡ Fast Response</span>
                <span>💰 Transparent Pricing</span>
                <span>🌍 Global Support</span>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
