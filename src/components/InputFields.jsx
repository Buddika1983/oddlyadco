"use client";
import React, { useEffect } from "react";
import Link from "next/link";

export default function InputFields() {
    useEffect(() => {
        const tabGroups = ["1", "2"];

        tabGroups.forEach((group) => {
            const tabs = document.querySelectorAll(`[data-group="${group}"]`);

            tabs.forEach((tab) => {
                tab.addEventListener("click", (e) => {
                    e.preventDefault();
                    const value = tab.dataset.tab;

                    // Remove active class from all tabs in this group
                    tabs.forEach((t) => {
                        const isActive = t === tab;
                        t.classList.toggle("segmented-item-active", isActive);
                        if (isActive) {
                            t.setAttribute("aria-current", "page");
                        } else {
                            t.removeAttribute("aria-current");
                        }
                    });
                });
            });
        });

        // Cleanup listeners on unmount
        return () => {
            tabGroups.forEach((group) => {
                const tabs = document.querySelectorAll(`[data-group="${group}"]`);
                tabs.forEach((tab) => {
                    tab.replaceWith(tab.cloneNode(true)); // removes listeners
                });
            });
        };
    }, []);

    return (
        <div className="bg-white">
            <div className="pb-20">
                <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black px-6">
                    Inputs, Search, Segment Controll & Verticle Navigation
                </h1>

                {/* Input Fields */}
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Input Without Placeholder Field
                    </h1>

                    {/* Input Without Placeholder Field */}
                    <div className="form-7">
                        <input
                            className="input-field"
                            type="name"
                            name="name"
                            id="name"
                            aria-label="name"
                        />
                    </div>

                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Input With Placeholder Field
                    </h1>

                    {/* Input With Placeholder Field */}
                    <div className="form-7">
                        <input
                            className="input-field"
                            type="name"
                            name="name"
                            id="name"
                            aria-label="name"
                            placeholder="Something about myself."
                        />
                    </div>

                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Input Textarea Without Placeholder Field
                    </h1>

                    {/* Input Textarea Without Placeholder Field */}
                    <div className="form-7">
                        <div>
                            <label htmlFor="comment" className="input-label">
                                Add your comment
                            </label>
                            <div className="mt-2">
                                <textarea rows="4" name="comment" id="comment"></textarea>
                            </div>
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Input Textarea With Placeholder Field
                    </h1>

                    {/* Input Textarea With Placeholder Field */}
                    <div className="form-7">
                        <div>
                            <label htmlFor="comment" className="input-label">
                                Add your comment
                            </label>
                            <div className="mt-2">
                                <textarea
                                    rows="4"
                                    name="comment"
                                    id="comment"
                                    placeholder="Something about myself."
                                ></textarea>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search Field */}
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Search Field
                    </h1>

                    <div className="relative w-full">
                        <input
                            type="text"
                            id="search"
                            name="search"
                            placeholder="Search..."
                            className="search-input"
                        />
                        <div className="search-icon">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                            >
                                <path
                                    d="M9.58332 17.5C13.9556 17.5 17.5 13.9556 17.5 9.58333C17.5 5.21108 13.9556 1.66667 9.58332 1.66667C5.21107 1.66667 1.66666 5.21108 1.66666 9.58333C1.66666 13.9556 5.21107 17.5 9.58332 17.5Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M18.3333 18.3333L16.6667 16.6667"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Vertical Navigation */}
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Vertical Navigation (Sidebar - Team & link)
                    </h1>

                    <nav className="sidebar-fill" aria-label="Sidebar">
                        <ul role="list">
                            {/* Sidebar items */}
                            {["Team 1", "Team 2", "Link 1", "Link 2", "link 3", "link 4"].map(
                                (item, idx) => (
                                    <li key={idx}>
                                        <Link href="#" className="sidebar-item group">
                                            <svg
                                                className="sidebar-item-icon"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="22"
                                                height="22"
                                                viewBox="0 0 22 22"
                                                fill="none"
                                            >
                                                <path
                                                    d="M8.02 1.84L2.63 6.04C1.73 6.74 1 8.23 1 9.36V16.77C1 19.09 2.89 20.99 5.21 20.99H16.79C19.11 20.99 21 19.09 21 16.78V9.5C21 8.29 20.19 6.74 19.2 6.05L13.02 1.72C11.62 0.74 9.37 0.79 8.02 1.84Z"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                            {item}
                                            <span
                                                className="sidebar-item-arrow"
                                                aria-hidden="true"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="8"
                                                    height="14"
                                                    viewBox="0 0 8 14"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M1.6825 12.94L6.5725 8.05C7.15 7.4725 7.15 6.5275 6.5725 5.95L1.6825 1.06"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeMiterlimit="10"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </span>
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Segment Controls */}
            <div className="pb-20 bg-gray-500">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Segment-item
                    </h1>

                    {/* Default Segment */}
                    <div className="w-full mb-16">
                        <div className="block mt-4">
                            <nav
                                className="flex space-x-2 w-fit px-0.5 py-1"
                                aria-label="Tabs"
                            >
                                <Link
                                    href="#"
                                    className="segmented-item"
                                    data-tab="search"
                                    data-group="1"
                                >
                                    Search
                                </Link>
                                <Link
                                    href="#"
                                    className="segmented-item segmented-item-active"
                                    data-tab="ai"
                                    data-group="1"
                                    aria-current="page"
                                >
                                    AI Mode
                                </Link>
                            </nav>
                        </div>
                    </div>

                    {/* Mobile/Desktop Segment */}
                    <h1 className="text-2xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">
                        Segment controller Desktop/ Mobile
                    </h1>

                    <div className="w-full">
                        <div className="block mt-4">
                            <nav
                                className="flex space-x-2 w-fit p-1 bg-neutral-800 rounded-full"
                                aria-label="Tabs"
                            >
                                <Link
                                    href="#"
                                    className="segmented-item segmented-item-active text-white"
                                    data-tab="ai"
                                    data-group="2"
                                    aria-current="page"
                                >
                                    AI Mode
                                </Link>
                                <Link
                                    href="#"
                                    className="segmented-item text-white"
                                    data-tab="search"
                                    data-group="2"
                                >
                                    Search
                                </Link>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
