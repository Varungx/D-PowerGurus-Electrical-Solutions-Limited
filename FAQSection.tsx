"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do you provide free quotes?",
    answer: "Yes, we provide free initial estimates for most projects. For complex installations or detailed troubleshooting, a site visit may be required which might carry a small assessment fee that is deductible from the final project cost.",
  },
  {
    question: "Are you available for emergency repairs?",
    answer: "Absolutely. We offer 24/7 emergency support for critical issues like complete power loss, sparking panels, or dangerous electrical faults. Call us directly for immediate assistance.",
  },
  {
    question: "What areas do you serve?",
    answer: "We primarily serve Trinidad and Tobago, with focused coverage in major residential and commercial hubs. Contact us to confirm if we cover your specific location.",
  },
  {
    question: "Do you handle both residential and commercial projects?",
    answer: "Yes, we are fully equipped and qualified to handle everything from small home repairs to large-scale commercial fit-outs and maintenance contracts.",
  },
  {
    question: "How long does a typical installation take?",
    answer: "Timelines vary by project size. A simple outlet installation might take an hour, while a full commercial fit-out could take several weeks. We provide clear timeline estimates with every quote.",
  },
  {
    question: "Do you offer a warranty on your work?",
    answer: "Yes, we stand by our craftsmanship. We provide a standard warranty on all our installations, in addition to any manufacturer warranties on materials used.",
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes, D’ Power Gurus Electrical Solutions Ltd is a registered business operating under strict professional and safety standards, ensuring all work meets local electrical codes.",
  },
  {
    question: "What materials do you use?",
    answer: "We use high-quality, contractor-grade materials from trusted manufacturers to ensure the longevity and safety of your electrical systems.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Got Questions?</h2>
          <p className="text-4xl font-black text-charcoal mb-6">Frequently Asked Questions</p>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-charcoal">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="h-5 w-5 text-primary" />
                ) : (
                  <Plus className="h-5 w-5 text-gray-400" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
