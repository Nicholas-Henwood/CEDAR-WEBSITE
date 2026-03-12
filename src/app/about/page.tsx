import { AboutIntroSplitA, AboutIntroSplitAProps } from "@/components/sections/about/AboutA";
import { AboutCTASectionD, AboutCTASectionDProps } from "@/components/sections/about/AboutCTAD";
import { FounderQuoteA, FounderQuoteAProps } from "@/components/sections/about/AboutFounderQuoteA";
import { MissionVisionValuesB, MissionVisionValuesBProps } from "@/components/sections/about/AboutMissionValuesA";
import { StatsCredibilityA, StatsCredibilityAProps } from "@/components/sections/about/AboutStatsA";
import { TimelineStoryA, TimelineStoryAProps } from "@/components/sections/about/AboutTImelineStoryA";
import { FAQAccordionA, FAQAccordionAProps } from "@/components/sections/faq/FAQAccordionA";
import { TeamGridA, TeamGridAProps } from "@/components/sections/team/TeamGridA";

export const faqAccordionAData: FAQAccordionAProps = {
    title: 'Frequently Asked Questions',
    subtitle: 'Find answers to common questions about our platform and how we can help your team succeed.',
    faqItems: [
        {
            id: 'faq-1',
            question: 'How do I get started with the platform?',
            answer: 'Getting started is simple. Sign up for an account, create your first project, and invite your team members. Our onboarding guide will walk you through the setup process, and you can start collaborating within minutes. We also provide video tutorials and live support to answer any questions.',
        },
        {
            id: 'faq-2',
            question: 'What integrations do you support?',
            answer: 'We integrate with over 100 popular tools including Slack, Jira, GitHub, Asana, Notion, and more. Our API also allows you to build custom integrations for your specific workflows. Check our integration marketplace for the full list of supported apps.',
        },
        {
            id: 'faq-3',
            question: 'Can I cancel my subscription anytime?',
            answer: `Yes, you can cancel your subscription at any time without penalties or hidden fees. If you cancel mid-month, your access continues until the end of your billing cycle. We'll help you export your data and ensure a smooth transition.`,
        },
        {
            id: 'faq-4',
            question: 'Is my data secure and encrypted?',
            answer: 'Absolutely. We use industry-standard AES-256 encryption for data at rest and TLS 1.2+ for data in transit. Our platform is SOC 2 Type II certified and complies with GDPR, HIPAA, and other regulatory standards. We also perform regular security audits.',
        },
        {
            id: 'faq-5',
            question: 'What is your uptime guarantee?',
            answer: 'We guarantee 99.9% uptime with our enterprise SLA. Our infrastructure is distributed across multiple data centers with automatic failover. For any issues, our support team is available 24/7 to assist you.',
        },
        {
            id: 'faq-6',
            question: 'Do you offer a free trial?',
            answer: 'Yes, we offer a 14-day free trial with full access to all features. No credit card is required to start. After the trial, you can choose a plan that fits your needs or continue exploring with our free tier.',
        },
    ],
};

export const aboutIntroSplitADefaults: AboutIntroSplitAProps = {
    title: "About",
    paragraphs: [
        "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    ],
    image: { src: "/placeholder.svg", alt: "Placeholder image" },
    primaryCta: { label: "Learn more", href: "/contact" },
};

export const missionVisionValuesBDefaults: MissionVisionValuesBProps = {
    title: "Mission, Vision, Values",
    subtitle: "A short supporting line that frames what you stand for.",
    blocks: [
        { title: "Mission", description: "Our mission is to empower businesses with innovative solutions that drive growth and efficiency." },
        { title: "Vision", description: "We envision a world where technology seamlessly integrates into every aspect of business operations." },
        { title: "Values", description: "Integrity, innovation, collaboration, and customer-centricity guide all our decisions." },
    ],
};

export const teamGridADefaults: TeamGridAProps = {
    title: "Team",
    subtitle: "A short supporting line introducing the people behind the work.",
    members: [
        {
            name: "Name",
            role: "Role",
            bio: "Passionate about driving innovation and building exceptional products with a focus on user experience.",
            image: { src: "/placeholder.svg", alt: "Placeholder avatar" },
        },
        {
            name: "Name",
            role: "Role",
            bio: "Dedicated to fostering a collaborative team environment and delivering high-quality solutions that exceed client expectations.",
            image: { src: "/placeholder.svg", alt: "Placeholder avatar" },
        },
        {
            name: "Name",
            role: "Role",
            bio: "Committed to leveraging cutting-edge technologies to solve complex problems and create impactful digital experiences.",
            image: { src: "/placeholder.svg", alt: "Placeholder avatar" },
        },
    ],
};

export const timelineStoryADefaults: TimelineStoryAProps = {
    title: "Timeline",
    subtitle: "A short supporting line introducing your journey.",
    milestones: [
        { year: "2020", title: "Milestone", description: "Short description." },
        { year: "2022", title: "Milestone", description: "Short description." },
        { year: "2024", title: "Milestone", description: "Short description." },
    ],
};

export const statsCredibilityADefaults: StatsCredibilityAProps = {
    title: "Our Impact in Numbers",
    stats: [
        { value: "10+", label: "Years of Experience" },
        { value: "190", label: "Happy Customers" },
        { value: "99%", label: "Customer Satisfaction" },
    ],
};

export const founderQuoteADefaults: FounderQuoteAProps = {
    quote: "Our founder's vision is to create a company that not only delivers exceptional products but also inspires others to achieve their own goals.",
    name: "Ross Beukes",
    role: "Founder & Chief Architect",
    image: { src: "/placeholder.svg", alt: "Placeholder avatar" },
};

export const aboutCTASectionDDefaults: AboutCTASectionDProps = {
    title: "About + Call to action",
    description: "We're building the future of collaborative work by combining powerful technology with human-centered design. Our platform empowers teams to work smarter, faster, and more creatively together.",
    primaryCta: { label: "Get started", href: "/contact" },
};


export default function About() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <h1 className="text-3xl font-bold">About Pages: </h1>

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">About Page A: </h2>
                <div className="bg-muted">
                    <AboutIntroSplitA {...aboutIntroSplitADefaults} />
                </div>
            </section >

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">About + Call to Action D: </h2>
                <div className="bg-muted">
                    <AboutCTASectionD {...aboutCTASectionDDefaults} />
                </div>
            </section>

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">Mission, Vision, Values: </h2>
                <div className="bg-muted">
                    <MissionVisionValuesB {...missionVisionValuesBDefaults} />
                </div>
            </section>

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">Team Grid A: </h2>
                <div className="bg-muted">
                    <TeamGridA {...teamGridADefaults} />
                </div>
            </section>

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">Timeline Story A: </h2>
                <div className="bg-muted">
                    <TimelineStoryA {...timelineStoryADefaults} />
                </div>
            </section>

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">Stats Credibility A: </h2>
                <div className="bg-muted">
                    <StatsCredibilityA {...statsCredibilityADefaults} />
                </div>
            </section>

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">Founder Quote A: </h2>
                <div className="bg-muted">
                    <FounderQuoteA {...founderQuoteADefaults} />
                </div>
            </section>

            <section className="my-16">
                <h2 className="text-xl font-semibold mb-4 text-center">FAQ Accordion A: </h2>
                <div className="bg-muted">
                    <FAQAccordionA {...faqAccordionAData}></FAQAccordionA>
                </div>
            </section>

        </main>
    );
}