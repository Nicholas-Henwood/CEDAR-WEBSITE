'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

export interface FAQAccordionAProps {
    title: string;
    subtitle: string;
    faqItems: FAQItem[];
}

export function FAQAccordionA({
    title,
    subtitle,
    faqItems,
}: FAQAccordionAProps) {
    return (
        <section className="w-full bg-background py-16 md:py-24 lg:py-32">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12 text-center md:mb-16">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
                        {title}
                    </h2>
                    <p className="text-base text-muted-foreground sm:text-lg md:text-xl text-pretty">
                        {subtitle}
                    </p>
                </div>

                {/* Accordion */}
                <Accordion type="single" collapsible className="w-full space-y-3">
                    {faqItems.map((item, index) => (
                        <AccordionItem key={item.id} value={item.id} className="border border-foreground rounded-lg px-6 my-2 py-2 hover:bg-muted transition-colors duration-300">
                            <AccordionTrigger className="text-base font-semibold text-foreground hover:text-primary sm:text-lg">
                                {item.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-base text-muted-foreground pt-4">
                                {item.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}