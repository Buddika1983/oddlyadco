"use client";
import React, { useEffect } from "react";

export default function ButtonGroup() {
    useEffect(() => {
        const dropdownGroups = document.querySelectorAll(".dropdown-btn-group");

        dropdownGroups.forEach((group) => {
            const toggleBtn = group.querySelector(".dropdown-toggle");
            const menu = group.querySelector(".dropdown-menu-group-btn");

            if (toggleBtn && menu) {
                toggleBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    menu.classList.toggle("hidden");
                });

                // Close dropdown on outside click
                document.addEventListener("click", (e) => {
                    if (!group.contains(e.target)) {
                        menu.classList.add("hidden");
                    }
                });
            }
        });

        // Cleanup event listeners on unmount
        return () => {
            dropdownGroups.forEach((group) => {
                const toggleBtn = group.querySelector(".dropdown-toggle");
                if (toggleBtn) {
                    toggleBtn.replaceWith(toggleBtn.cloneNode(true)); // remove all listeners
                }
            });
        };
    }, []);

    return (
        <div className="bg-gray-500 text-center">
            <h1 className="text-3xl font-bold text-white text-center py-10 mb-14 border-b border-b-white">
                Button Group
            </h1>

            <div className="px-4 pb-16">
                <div className="grid justify-center space-y-12 md:grid-cols-2 gap-8 px-4 pb-16">
                    {/* Property 1: Basic Buttons */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">
                            Property 1: Basic Buttons
                        </h2>
                        <div className="btn-group">
                            <button type="button" className="rounded-l-md basic-btn-group">
                                Years
                            </button>
                            <button type="button" className="-ml-px basic-btn-group">
                                Months
                            </button>
                            <button
                                type="button"
                                className="-ml-px rounded-r-md basic-btn-group"
                            >
                                Days
                            </button>
                        </div>
                    </div>

                    {/* Property 2: Icon only Buttons */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">
                            Property 2: Icon only Buttons
                        </h2>
                        <div className="btn-group">
                            <button type="button" className="rounded-l-md icon-btn-group">
                                <span className="sr-only">Previous</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                >
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M12.7071 5.29289C13.0976 5.68342 13.0976 6.31658 12.7071 6.70711L9.41421 10L12.7071 13.2929C13.0976 13.6834 13.0976 14.3166 12.7071 14.7071C12.3166 15.0976 11.6834 15.0976 11.2929 14.7071L7.29289 10.7071C6.90237 10.3166 6.90237 9.68342 7.29289 9.29289L11.2929 5.29289C11.6834 4.90237 12.3166 4.90237 12.7071 5.29289Z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </button>
                            <button type="button" className="-ml-px rounded-r-md icon-btn-group">
                                <span className="sr-only">Next</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                >
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M7.29289 14.7071C6.90237 14.3166 6.90237 13.6834 7.29289 13.2929L10.5858 10L7.29289 6.70711C6.90237 6.31658 6.90237 5.68342 7.29289 5.29289C7.68342 4.90237 8.31658 4.90237 8.70711 5.29289L12.7071 9.29289C13.0976 9.68342 13.0976 10.3166 12.7071 10.7071L8.70711 14.7071C8.31658 15.0976 7.68342 15.0976 7.29289 14.7071Z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
