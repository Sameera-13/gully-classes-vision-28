import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "What is Zakat?",
        answer: "Zakat is a mandatory charitable contribution for Muslims who meet the nisab threshold. It is 2.5% of your total wealth and is intended to purify your wealth and help those in need."
    },
    {
        question: "Who receives my Zakat?",
        answer: "Your Zakat is distributed strictly to the eight categories of eligible beneficiaries (Asnaf) as defined in the Quran, including the poor, the needy, and those in debt. We focus primarily on education, widows, and emergency relief."
    },
    {
        question: "How is it distributed?",
        answer: "We have a transparent process where Zakat is collected, verified, and then distributed either in cash or as direct aid (like school fees, rations, or medical bills). We ensure 100% of the Zakat reaches the beneficiary."
    },
    {
        question: "Will I get a receipt?",
        answer: "Yes, you will receive a donation receipt immediately after your payment is processed. You can use this for your records."
    },
    {
        question: "Is 100% Zakat used?",
        answer: "Yes. Gully Classes Foundation maintains a 100% Zakat Utilization Policy. We cover our administrative and operational costs from general donations (Sadaqah) and interest income, ensuring every rupee of your Zakat goes to the needy."
    }
];

export const ZakatFAQ = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container px-4 mx-auto max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold font-display text-slate-900 mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-slate-600">
                        Common questions about Zakat and our distribution policy.
                    </p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border rounded-xl px-4 border-slate-100 data-[state=open]:border-emerald-100 data-[state=open]:bg-emerald-50/30 transition-all">
                            <AccordionTrigger className="text-left font-semibold text-slate-900 hover:text-emerald-700 py-6 text-lg">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6 text-base">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
};
