"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  {
    question: "How do I search for land?",
    answer:
      "You can use our search bar on the homepage to search by state and LGA, or browse our listings by land type (Commercial Land, Residential Land, Agricultural Land, Development Land, or Estate Land).",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We operate across major cities in Nigeria including Lagos, Abuja, Port Harcourt, Kano, Ibadan, Enugu, and Kaduna.",
  },
  {
    question: "How can I schedule a land viewing?",
    answer:
      "You can contact us through our contact page, call us at 09069434450, or email us at info@landequityafrica.com to schedule a viewing.",
  },
  {
    question: "What documents do I need to buy land?",
    answer:
      "We assist with all legal documentation. Typically, you'll need valid identification, proof of income, and we'll guide you through the title verification and transfer process.",
  },
  {
    question: "Do you offer land financing options?",
    answer:
      "Yes, we work with various financial institutions to help you secure financing for your land purchase. Contact us for more information.",
  },
  {
    question: "Can I list my land for sale?",
    answer:
      "Absolutely! Visit our 'Sell Land' page to submit your land listing. Our team will review and contact you to proceed.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <AnimatedSection delay={100}>
      <section className="py-16 bg-gradient-to-b from-gray-900 to-primary-green">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Frequently Asked Questions
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-0.5 bg-primary-green"></div>
            <div className="w-2 h-2 bg-primary-green rounded-full"></div>
            <div className="w-12 h-0.5 bg-primary-green"></div>
          </div>
          <p className="text-xl text-white font-semibold">Get Answers</p>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800 transition-colors"
              >
                <span className="text-white font-semibold text-lg">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-primary-green transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-800">
                  <p className="text-gray-300">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}

