import { ContactSplitA, ContactSplitAProps } from "@/components/sections/cta/ContactA";
import { CTABannerA, CTABannerAProps } from "@/components/sections/cta/CTABannerA";
import { CTAInlineA, ctaInlineADefaults } from "@/components/sections/cta/CTAInlineA";

export const ctaBannerAData: CTABannerAProps = {
    headline: 'Ready to transform your workflow?',
    copy: 'Join thousands of teams already saving time and reducing costs. Start your free trial today—no credit card required.',
    ctaLabel: 'Start free trial',
    ctaHref: '/signup',
    ctaVariant: 'outline',
    ctaBackgroundColor: 'black',
};


export const contactSplitAData: ContactSplitAProps = {
    sectionTitle: 'Get in Touch',
    sectionSubtitle: 'Have questions? Our team is here to help. Reach out and we\'ll respond within 24 hours.',
    contactDetails: [
        {
            id: 'email',
            label: 'Email',
            value: 'hello@company.com',
        },
        {
            id: 'phone',
            label: 'Phone',
            value: '+1 (555) 123-4567',
        },
        {
            id: 'address',
            label: 'Address',
            value: '123 Business Ave, San Francisco, CA 94105',
        },
        {
            id: 'hours',
            label: 'Business Hours',
            value: 'Monday - Friday, 9 AM - 6 PM PST',
        },
    ],
    formTitle: 'Send us a Message',
    formSubtitle: 'Fill out the form and we\'ll get back to you shortly.',
    formFields: [
        {
            id: 'name',
            label: 'Full Name',
            placeholder: 'John Doe',
            type: 'text',
        },
        {
            id: 'email',
            label: 'Email Address',
            placeholder: 'john@example.com',
            type: 'email',
        },
        {
            id: 'phone',
            label: 'Phone Number',
            placeholder: '+1 (555) 000-0000',
            type: 'tel',
        },
        {
            id: 'message',
            label: 'Message',
            placeholder: 'Tell us how we can help...',
            type: 'textarea',
        },
    ],
    submitButtonLabel: 'Send Message',
    successMessage: 'Thank you! We\'ve received your message and will get back to you soon.',
};


export default function Contact() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1 className="text-3xl font-bold">Contact/CTA Pages: </h1>
            <section className="w-full bg-background py-16 md:py-24 text-center">
                <h2 className="text-xl font-semibold mb-4">CTA Banner A: </h2>
                <div className="flex min-h-screen flex-col items-center justify-between bg-muted m-24 p-24">
                    <CTABannerA {...ctaBannerAData}></CTABannerA>
                </div>
            </section>
            <section className="w-full bg-background py-16 md:py-24 text-center">
                <h2 className="text-xl font-semibold mb-4">Contact Split A: </h2>
                <div className="flex min-h-screen flex-col items-center justify-between bg-muted m-24 p-24">
                    <ContactSplitA {...contactSplitAData}></ContactSplitA>
                </div>
            </section>
            <section className="w-full bg-background py-16 md:py-24 text-center">
                <h2 className="text-xl font-semibold mb-4">CTA Inline A: </h2>
                <div className="flex flex-col items-center justify-between bg-muted m-24 p-24">
                    <CTAInlineA {...ctaInlineADefaults}></CTAInlineA>
                </div>
            </section>
        </main>
    );
}