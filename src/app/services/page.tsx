import { FeaturesIconGridA, FeaturesIconGridAProps, } from "@/components/sections/services/FeatureGridA";

export const featuresIconGridAData: FeaturesIconGridAProps = {
    sectionTitle: 'Powerful Features Built for Teams',
    sectionSubtitle:
        'Everything you need to streamline workflows, boost productivity, and collaborate seamlessly across your organization.',
    features: [
        {
            id: 'automation',
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                </svg>
            ),
            title: 'Smart Automation',
            description:
                'Automate repetitive tasks and workflows. Let intelligent systems handle routine work while your team focuses on strategic initiatives.',
        },
        {
            id: 'collaboration',
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292m0-5.292V2.5m0 16.354v1.646m8-8.354h1.646m-1.646 0a4 4 0 010 5.292M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            ),
            title: 'Real-Time Collaboration',
            description:
                'Work together effortlessly with instant sync, live updates, and shared workspaces. See changes as they happen across your entire team.',
        },
        {
            id: 'insights',
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                </svg>
            ),
            title: 'Advanced Analytics',
            description:
                'Gain actionable insights with detailed reports and dashboards. Track performance metrics and make data-driven decisions in real time.',
        },
        {
            id: 'integration',
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                </svg>
            ),
            title: 'Seamless Integration',
            description:
                'Connect with your favorite tools and platforms. API-first design lets you integrate with existing workflows without friction.',
        },
        {
            id: 'security',
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                </svg>
            ),
            title: 'Enterprise Security',
            description:
                'Rest easy with bank-level encryption, compliance certifications, and comprehensive access controls for complete data protection.',
        },
        {
            id: 'support',
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                </svg>
            ),
            title: '24/7 Expert Support',
            description:
                'Get help when you need it. Our dedicated support team is always available to assist with onboarding, troubleshooting, and optimization.',
        },
    ],
};

export default function Services() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1 className="text-3xl font-bold">Services Pages : </h1>

            <section className="w-full bg-background py-16 md:py-24 text-center">
                <h2 className="text-xl font-semibold mb-4">Feature Grid A: </h2>
                <div className="flex min-h-screen flex-col items-center justify-between bg-muted p-24">
                    <FeaturesIconGridA {...featuresIconGridAData} />
                </div>
            </section>
        </main>
    );
}