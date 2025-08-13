"use client";
import React, { useEffect } from "react";
import Link from "next/link";

export default function Buttons() {
    useEffect(() => {
        const button = document.getElementById('default-dropdown-btn');
        const dropdown = document.getElementById('default-dropdown-menu-btn');

        button.addEventListener('click', () => {
            const isHidden = dropdown.classNameList.contains('hidden');

            // Toggle classNamees
            dropdown.classNameList.toggle('hidden');
            dropdown.classNameList.toggle('scale-95');
            dropdown.classNameList.toggle('scale-100');
            dropdown.classNameList.toggle('opacity-0');
            dropdown.classNameList.toggle('opacity-100');
        });

        // Optional: Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!button.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classNameList.add('hidden', 'scale-95', 'opacity-0');
                dropdown.classNameList.remove('scale-100', 'opacity-100');
            }
        });
    }, []);

    return (
        <div className="bg-gray-500 text-center">
            <h1 className="text-3xl font-bold text-gray-50 text-center py-10 mb-14 border-b border-b-white">Buttons</h1>


            <div className="grid justify-center space-y-12 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 pb-16">
                {/* <!--  Primary Button Section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">Primary Buttons</h2>
                    {/* <!-- button --> */}
                    <button className="btn btn-primary">
                        Primary Button
                    </button>
                </div>
                {/* <!--  Primary Button Section Ends --> */}

                {/* <!--  Secondary Button Section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">Secondary Buttons</h2>
                    {/* <!-- button --> */}
                    <button className="btn btn-secondary">
                        Secondary Button
                    </button>
                </div>
                {/* <!--  Secondary Button Section Ends --> */}

                {/* <!--  White Button Section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">White Buttons</h2>
                    {/* <!-- button --> */}
                    <button className="btn btn-white">
                        White Button
                    </button>
                </div>
                {/* <!--  White Button Section Ends --> */}

                {/* <!--  Primary With Icon Button Section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">Primary With Icon Buttons</h2>
                    {/* <!--  Button --> */}
                    <button className="btn btn-primary">
                        Primary With Icon Button
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 6.45837V10.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.5667 7.14999V12.85C17.5667 13.7833 17.0667 14.65 16.2584 15.125L11.3083 17.9833C10.5 18.45 9.5 18.45 8.68333 17.9833L3.73333 15.125C2.92499 14.6583 2.42499 13.7916 2.42499 12.85V7.14999C2.42499 6.21665 2.92499 5.34995 3.73333 4.87495L8.68333 2.01663C9.49166 1.54996 10.4917 1.54996 11.3083 2.01663L16.2584 4.87495C17.0667 5.34995 17.5667 6.20832 17.5667 7.14999Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 13.5V13.5833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
                {/* <!--  Primary With Icon Button Section Ends --> */}

                {/* <!--  Secondary With Icon Button Section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">Secondary With Icon Buttons</h2>
                    {/* <!-- Button --> */}
                    <button className="btn btn-secondary">
                        Secondary With Icon Button
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 6.45837V10.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.5667 7.14999V12.85C17.5667 13.7833 17.0667 14.65 16.2584 15.125L11.3083 17.9833C10.5 18.45 9.5 18.45 8.68333 17.9833L3.73333 15.125C2.92499 14.6583 2.42499 13.7916 2.42499 12.85V7.14999C2.42499 6.21665 2.92499 5.34995 3.73333 4.87495L8.68333 2.01663C9.49166 1.54996 10.4917 1.54996 11.3083 2.01663L16.2584 4.87495C17.0667 5.34995 17.5667 6.20832 17.5667 7.14999Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 13.5V13.5833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
                {/* <!--  Secondary With Icon Button Section Ends --> */}

                {/* <!--  White With Icon Button Section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">White With Icon Buttons</h2>
                    {/* <!-- Button --> */}
                    <button className="btn btn-white">
                        White With Icon Button
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 6.45837V10.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.5667 7.14999V12.85C17.5667 13.7833 17.0667 14.65 16.2584 15.125L11.3083 17.9833C10.5 18.45 9.5 18.45 8.68333 17.9833L3.73333 15.125C2.92499 14.6583 2.42499 13.7916 2.42499 12.85V7.14999C2.42499 6.21665 2.92499 5.34995 3.73333 4.87495L8.68333 2.01663C9.49166 1.54996 10.4917 1.54996 11.3083 2.01663L16.2584 4.87495C17.0667 5.34995 17.5667 6.20832 17.5667 7.14999Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 13.5V13.5833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
                {/* <!--  White With Icon Button Section Ends --> */}

                {/* <!--  Circular Button Section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">Circular Buttons</h2>
                    {/* <!--  Button --> */}
                    <button className="btn btn-circular">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 6.45837V10.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.5667 7.14999V12.85C17.5667 13.7833 17.0667 14.65 16.2584 15.125L11.3083 17.9833C10.5 18.45 9.5 18.45 8.68333 17.9833L3.73333 15.125C2.92499 14.6583 2.42499 13.7916 2.42499 12.85V7.14999C2.42499 6.21665 2.92499 5.34995 3.73333 4.87495L8.68333 2.01663C9.49166 1.54996 10.4917 1.54996 11.3083 2.01663L16.2584 4.87495C17.0667 5.34995 17.5667 6.20832 17.5667 7.14999Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 13.5V13.5833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
                {/* <!--  Circular Button Section Ends --> */}

                {/* <!-- Dropdown Button section Starts --> */}
                <div>
                    <h2 className="text-xl font-bold text-gray-50 text-center pb-2 mb-4 border-b border-b-white">Dropdown Buttons</h2>
                    {/* <!-- button --> */}
                    <div className="default-dropdown-btn-wapper">
                        <div>
                            <button type="button" id="default-dropdown-btn"
                                className="default-dropdown-btn" aria-expanded="false" aria-haspopup="true">
                                Options
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M5.29289 7.29289C5.68342 6.90237 6.31658 6.90237 6.7071 7.29289L9.99999 10.5858L13.2929 7.29289C13.6834 6.90237 14.3166 6.90237 14.7071 7.29289C15.0976 7.68342 15.0976 8.31658 14.7071 8.70711L10.7071 12.7071C10.3166 13.0976 9.68341 13.0976 9.29289 12.7071L5.29289 8.70711C4.90237 8.31658 4.90237 7.68342 5.29289 7.29289Z" fill="currentColor" />
                                </svg>
                            </button>
                        </div>

                        {/* <!-- Dropdown menu --> */}
                        <div id="default-dropdown-menu-btn"
                            className="hidden default-dropdown-menu "
                            role="menu" aria-orientation="vertical" aria-labelledby="default-dropdown-btn" tabindex="-1">
                            <div className="py-1" role="none">
                                <Link href="#" className="default-dropdown-item" role="menuitem"
                                    tabindex="-1" id="menu-item-0">Account settings</Link>
                                <Link href="#" className="default-dropdown-item" role="menuitem"
                                    tabindex="-1" id="menu-item-1">Support</Link>
                                <Link href="#" className="default-dropdown-item" role="menuitem"
                                    tabindex="-1" id="menu-item-2">License</Link>
                                <form method="POST" action="#" role="none">
                                    <button type="submit"
                                        className="text-left w-full default-dropdown-item"
                                        role="menuitem" tabindex="-1" id="menu-item-3">Sign out</button>
                                </form>
                            </div>
                        </div>
                    </div>


                </div>

            </div>

        </div>
    );
}
