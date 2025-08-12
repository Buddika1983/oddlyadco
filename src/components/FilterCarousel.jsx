"use client";
import React, { useEffect, useRef } from "react";
import "tiny-slider/dist/tiny-slider.css";
import { tns } from "tiny-slider/src/tiny-slider";

export default function FilterCarousel({ categories = [], activeCategory, onCategoryChange }) {
    const sliderRef = useRef(null);
    const sliderInstance = useRef(null);

    console.log("FilterCarousel categories:", categories);

    useEffect(() => {
        // Destroy previous slider instance if exists
        if (sliderInstance.current) {
            sliderInstance.current.destroy();
            sliderInstance.current = null;
        }

        // Wait until categories are available
        if (categories.length > 0 && sliderRef.current) {
            sliderInstance.current = tns({
                container: sliderRef.current,
                items: 9,
                slideBy: 1,
                controls: false,
                mouseDrag: true,
                nav: false,
                gutter: 0,
                responsive: {
                    320: { items: 3 },
                    768: { items: 7 },
                    1024: { items: 9 },
                },
            });

            document
                .querySelector(".filter-carousel-prev-arrow")
                ?.addEventListener("click", () => sliderInstance.current.goTo("prev"));
            document
                .querySelector(".filter-carousel-next-arrow")
                ?.addEventListener("click", () => sliderInstance.current.goTo("next"));
        }

        // Cleanup on unmount
        return () => {
            if (sliderInstance.current) {
                sliderInstance.current.destroy();
                sliderInstance.current = null;
            }
        };
    }, [categories]); // Run again when categories change

    return (
        <div className="flex justify-center items-center max-w-full mx-auto px-6">
            <div className="filter-carousel w-full relative">
                <button className="filter-carousel-arrow filter-carousel-prev-arrow absolute left-0 top-1/2 -translate-y-1/2 z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.477 17.5228 2 12 2 6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10Z" stroke="#7E1D36" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13.26 15.53 9.74 12l3.52-3.53" stroke="#7E1D36" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                <div className="filter-carousel-slider" ref={sliderRef}>
                    {categories.map((cat) => (
                        <div className="slider-item" key={cat.slug}>
                            <button
                                onClick={() => onCategoryChange(cat.slug)}
                                className={`slider-btn ${activeCategory === cat.slug ? "slider-active" : ""}`}
                            >
                                {cat.name}
                            </button>
                        </div>
                    ))}
                </div>

                <button className="filter-carousel-arrow filter-carousel-next-arrow absolute right-0 top-1/2 -translate-y-1/2 z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" stroke="#7E1D36" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M10.74 15.53 14.26 12l-3.52-3.53" stroke="#7E1D36" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
