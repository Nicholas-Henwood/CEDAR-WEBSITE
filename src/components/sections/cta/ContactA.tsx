'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';

export interface ContactDetail {
    id: string;
    label: string;
    value: string;
    icon?: string;
}

export interface FormField {
    id: string;
    label: string;
    placeholder: string;
    type: 'text' | 'email' | 'tel' | 'textarea';
}

export interface ContactSplitAProps {
    sectionTitle: string;
    sectionSubtitle: string;
    contactDetails: ContactDetail[];
    formTitle: string;
    formSubtitle: string;
    formFields: FormField[];
    submitButtonLabel: string;
    successMessage?: string;
}

export function ContactSplitA({
    sectionTitle,
    sectionSubtitle,
    contactDetails,
    formTitle,
    formSubtitle,
    formFields,
    submitButtonLabel,
    successMessage = "Thank you! We'll be in touch soon.",
}: ContactSplitAProps) {
    const [formData, setFormData] = useState<Record<string, string>>(
        formFields.reduce((acc, field) => ({ ...acc, [field.id]: '' }), {})
    );
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setFormData(formFields.reduce((acc, field) => ({ ...acc, [field.id]: '' }), {}));
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section className="w-full py-12 md:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 md:mb-16">
                    <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        {sectionTitle}
                    </h2>
                    <p className="text-pretty mt-4 text-lg text-muted-foreground">
                        {sectionSubtitle}
                    </p>
                </div>

                {/* Split Layout */}
                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Left Column - Contact Details */}
                    <div className="flex flex-col gap-6">
                        {contactDetails.map((detail) => (
                            <div key={detail.id} className="border-l-2 border-primary pl-4">
                                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                                    {detail.label}
                                </p>
                                <p className="mt-1 text-lg font-medium text-foreground">
                                    {detail.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Right Column - Contact Form */}
                    <Card className="p-6 sm:p-8">
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-foreground">
                                {formTitle}
                            </h3>
                            <p className="text-pretty mt-2 text-muted-foreground">
                                {formSubtitle}
                            </p>
                        </div>

                        {submitted && (
                            <div className="mb-6 rounded-lg bg-green-50 p-4">
                                <p className="text-sm font-medium text-green-700">
                                    {successMessage}
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {formFields.map((field) => (
                                <div key={field.id}>
                                    <Label htmlFor={field.id} className="mb-2 block text-sm font-medium">
                                        {field.label}
                                    </Label>
                                    {field.type === 'textarea' ? (
                                        <Textarea
                                            id={field.id}
                                            name={field.id}
                                            placeholder={field.placeholder}
                                            value={formData[field.id] || ''}
                                            onChange={handleChange}
                                            rows={4}
                                            className="resize-none"
                                            required
                                        />
                                    ) : (
                                        <Input
                                            id={field.id}
                                            name={field.id}
                                            type={field.type}
                                            placeholder={field.placeholder}
                                            value={formData[field.id] || ''}
                                            onChange={handleChange}
                                            required
                                        />
                                    )}
                                </div>
                            ))}
                            <Button
                                type="submit"
                                className="w-full"
                                size="lg"
                            >
                                {submitButtonLabel}
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>
        </section>
    );
}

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
