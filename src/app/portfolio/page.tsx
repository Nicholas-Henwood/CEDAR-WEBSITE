import { TestimonialsGridA, TestimonialsGridAProps } from "@/components/sections/testimonials/TestimonialGridA";

export const testimonialsGridAData: TestimonialsGridAProps = {
    heading: 'Trusted by industry leaders',
    subheading:
        'See how teams at leading companies use our platform to streamline workflows and drive growth.',
    testimonials: [
        {
            id: '1',
            quote:
                'This platform transformed how our team collaborates. We cut our project turnaround time by 40% in just three months.',
            name: 'Sarah Chen',
            role: 'Head of Product',
            company: 'TechVenture Inc',
            avatar: {
                src: '/avatars/sarah-chen.jpg',
                alt: 'Sarah Chen',
                fallback: 'SC',
            },
        },
        {
            id: '2',
            quote:
                'The automation features alone paid for itself. Our team now focuses on strategy instead of repetitive tasks.',
            name: 'Marcus Rodriguez',
            role: 'Operations Director',
            company: 'Global Solutions Ltd',
            avatar: {
                src: '/avatars/marcus-rodriguez.jpg',
                alt: 'Marcus Rodriguez',
                fallback: 'MR',
            },
        },
        {
            id: '3',
            quote:
                'Exceptional support and a product that actually listens to customer feedback. We recommend it to everyone in our network.',
            name: 'Emma Thompson',
            role: 'CEO',
            company: 'Innovate Studios',
            avatar: {
                src: '/avatars/emma-thompson.jpg',
                alt: 'Emma Thompson',
                fallback: 'ET',
            },
        },
    ],
};

export default function Portfolio() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1 className="text-3xl font-bold">Portfolio Pages: </h1>
            <section className="w-full bg-background py-16 md:py-24 text-center">
                <h2 className="text-xl font-semibold mb-4">Testimonial Grid A: </h2>
                <div className="flex min-h-screen flex-col items-center justify-between bg-muted p-24">
                    <TestimonialsGridA {...testimonialsGridAData}></TestimonialsGridA>
                </div>
            </section>
        </main>
    );
}