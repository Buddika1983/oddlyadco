"use client";
import { useState } from "react";

export default function Accordion() {
    const accordionItems = [
        {
            question: "Lorem ipsum dolor sit amet?",
            answer:
                "Pellentesque at lacus ut arcu volutpat vulputate. Aenean gravida tincidunt arcu ut tincidunt. Fusce in vehicula risus. Sed scelerisque risus in mollis tincidunt. Vestibulum interdum nibh vulputate felis viverra dignissim.",
        },
        {
            question: "Lorem ipsum dolor sit amet?",
            answer:
                "Pellentesque at lacus ut arcu volutpat vulputate. Aenean gravida tincidunt arcu ut tincidunt. Fusce in vehicula risus. Sed scelerisque risus in mollis tincidunt. Vestibulum interdum nibh vulputate felis viverra dignissim.",
        },
    ];

    const [openIndex, setOpenIndex] = useState(0); // open first item by default

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-gray-500">
            <h1 className="text-3xl font-bold text-gray-50 text-center py-10 mb-14 border-b border-b-white">
                Accordion
            </h1>

            <div className="flex justify-center">
                <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
                    <dl className="mt-16 max-w-2xl space-y-4">
                        {accordionItems.map((item, index) => (
                            <div key={index} className="accordion">
                                <dt>
                                    <button
                                        type="button"
                                        className="accordion-btn flex items-center justify-between w-full"
                                        onClick={() => toggleAccordion(index)}
                                        aria-expanded={openIndex === index}
                                    >
                                        <span className="text-base md:text-lg font-medium">
                                            {item.question}
                                        </span>
                                        <span className="ml-6 flex h-7 items-center">
                                            {openIndex === index ? (
                                                <svg
                                                    className="minus-icon"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="20"
                                                    height="21"
                                                    viewBox="0 0 20 21"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M15 13L10 8L5 13"
                                                        stroke="white"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            ) : (
                                                <svg
                                                    className="plus-icon"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="20"
                                                    height="21"
                                                    viewBox="0 0 20 21"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M5 8L10 13L15 8"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            )}
                                        </span>
                                    </button>
                                </dt>
                                {openIndex === index && (
                                    <dd className="accordion-content mt-3">
                                        <p className="text-sm md:text-base pt-4 max-w-72 md:max-w-xl">
                                            {item.answer}
                                        </p>
                                    </dd>
                                )}
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
