import { HeroSplitA, HeroSplitAProps } from "@/components/sections/hero/HeroA";
import { HeroCenteredB, HeroCenteredBProps, } from "@/components/sections/hero/HeroB";

export const heroSplitAData: HeroSplitAProps = {
    badge: 'Trusted by 5,000+ teams',
    badgeVariant: 'destructive',
    headline: 'Transform Your Workflow with Intelligent Automation',
    subheadline:
        'Streamline your business operations and save hours every week. Our platform integrates seamlessly with your existing tools to automate repetitive tasks and boost productivity.',
    secondaryCTA: {
        label: 'Watch Demo',
        href: '/demo',
        variant: 'outline',
    },
    primaryCTA: {
        label: 'Start Free Trial',
        href: '/signup',
        variant: "default",
    },
    trustIndicators: [
        { text: 'No credit card required. Start for free today.' },
        { text: 'Enterprise-grade security with SOC 2 compliance.' },
        { text: 'Dedicated support team available 24/7.' },
    ],
    imageSrc: 'https://redthread.uoregon.edu/files/large/affd16fd5264cab9197da4cd1a996f820e601ee4.jpg',
    imageAlt: 'Dashboard preview showing workflow automation',
};
export const heroCenteredBData: HeroCenteredBProps = {
    headline: 'Scale your business faster than ever',
    subheadline:
        'Join thousands of companies automating their workflows and cutting operational costs by 40%. Built for growth-focused teams.',
    cta: {
        label: 'Start Your Free Trial',
        href: '#signup',
        variant: 'default',
    },
    stats: [
        {
            label: 'Active Users',
            value: '50K+',
        },
        {
            label: 'Time Saved Monthly',
            value: '2.3M',
        },
        {
            label: 'Cost Reduction',
            value: '40%',
        },
    ],
};

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <HeroSplitA {...heroSplitAData} />
            <HeroCenteredB {...heroCenteredBData}></HeroCenteredB>
        </main>
    );
}