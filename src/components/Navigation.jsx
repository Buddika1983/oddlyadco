"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navigation() {
    useEffect(() => {
        const searchBtn = document.querySelector("#search-btn");
        const closeBtn = document.querySelector("#search-close-btn");
        const searchOverlay = document.querySelector("#search-overlay");

        if (searchBtn && closeBtn && searchOverlay) {
            searchBtn.addEventListener("click", () => {
                searchOverlay.classList.remove("hidden");
            });
            closeBtn.addEventListener("click", () => {
                searchOverlay.classList.add("hidden");
            });
        }

        // Example dropdown toggle
        document.querySelectorAll(".dropdown-toggle").forEach((toggle) => {
            toggle.addEventListener("click", (e) => {
                e.preventDefault();
                const menu = toggle.nextElementSibling;
                if (menu) {
                    menu.classList.toggle("hidden");
                }
            });
        });
    }, []);

    return (
        <nav className="bg-white h-full">
            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">Navigation</h1>

            <div className="px-4 pt-3 pb-6">
                {/* <!-- Navigation --> */}
                <header className="navbar">
                    <div className="max-w-full mx-auto px-6 lg:px-8 flex items-center justify-between py-3 lg:py-3">

                        {/* <!-- Logo --> */}
                        <Link href="#" className="brand-logo">
                            <div className="flex space-x-3 text-white text-xs lg:text-sm font-normal font-family-inter items-center divide-x divide-[rgba(255, 255, 255, 0.90)]">
                                <span className="pr-3">Metrics</span>
                                <span>
                                    <Image src="<?php echo get_template_directory_uri(); ?>/assets/images/logos/brand-logo.png" alt="brand-logo" height="44" width="107" />
                                </span>
                            </div>
                        </Link>

                        <div className="flex items-center gap-10">
                            {/* <!-- Navigation --> */}
                            <nav className="nav hidden lg:flex items-center space-x-2">
                                <Link href="#" className="nav-link">About</Link>

                                {/* <!-- Clickable Dropdown --> */}
                                <div className="relative">
                                    <button id="dropdown-btn" className="dropdown-btn nav-link flex items-center focus:outline-none">
                                        Dashboard
                                        <svg className="ml-1 w-3 h-3 text-slate-50" xmlns="http://www.w3.org/2000/svg" width="12" height="6" viewBox="0 0 12 6" fill="none">
                                            <path d="M5.99758 4.38275L10.0506 0.329999C10.1806 0.199833 10.3398 0.133166 10.5283 0.129999C10.7168 0.126666 10.8819 0.193332 11.0236 0.329999C11.1652 0.466499 11.2382 0.628666 11.2423 0.8165C11.2465 1.00433 11.1762 1.16908 11.0313 1.31075L6.59758 5.74425C6.51224 5.83275 6.41974 5.8975 6.32008 5.9385C6.22041 5.9795 6.11291 6 5.99758 6C5.88224 6 5.77474 5.9795 5.67508 5.9385C5.57541 5.8975 5.48133 5.83275 5.39283 5.74425L0.959076 1.31075C0.823909 1.17542 0.756742 1.01225 0.757576 0.82125C0.758576 0.63025 0.829909 0.466499 0.971576 0.329999C1.11324 0.193333 1.27674 0.125 1.46208 0.125C1.64724 0.125 1.80808 0.193333 1.94458 0.329999L5.99758 4.38275Z" fill="currentColor" />
                                        </svg>
                                    </button>
                                    <div id="dropdown-menu" className="dropdown-menu hidden">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <span className="text-slate-600 uppercase font-medium font-family-manrope text-sm/5">dashboards</span>
                                                <nav className="sidebar-fill pt-4" aria-label="Sidebar">
                                                    <ul role="list">
                                                        <li>
                                                            {/* <!-- Current: "bg-gray-50 text-indigo-600", Default: "text-gray-700 hover:text-indigo-600 hover:bg-gray-50" --> */}
                                                            <Link href="#" className="sidebar-item group">
                                                                <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                                    <path d="M12.37 2.15003L21.37 5.75C21.72 5.89 22 6.31 22 6.68V10C22 10.55 21.55 11 21 11H3C2.45 11 2 10.55 2 10V6.68C2 6.31 2.28 5.89 2.63 5.75L11.63 2.15003C11.83 2.07003 12.17 2.07003 12.37 2.15003Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M22 22H2V19C2 18.45 2.45 18 3 18H21C21.55 18 22 18.45 22 19V22Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M4 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M8 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M12 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M16 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M20 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M1 22H23" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M12 8.5C12.8284 8.5 13.5 7.82843 13.5 7C13.5 6.17157 12.8284 5.5 12 5.5C11.1716 5.5 10.5 6.17157 10.5 7C10.5 7.82843 11.1716 8.5 12 8.5Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                                Government Fiscal Operations
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <Link href="#" className="sidebar-item grou">
                                                                <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                                    <path d="M17.54 8.31001C18.8986 8.31001 20 7.20863 20 5.85001C20 4.49139 18.8986 3.39001 17.54 3.39001C16.1814 3.39001 15.08 4.49139 15.08 5.85001C15.08 7.20863 16.1814 8.31001 17.54 8.31001Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M6.46001 8.31001C7.81863 8.31001 8.92 7.20863 8.92 5.85001C8.92 4.49139 7.81863 3.39001 6.46001 3.39001C5.10139 3.39001 4 4.49139 4 5.85001C4 7.20863 5.10139 8.31001 6.46001 8.31001Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M17.54 20.61C18.8986 20.61 20 19.5086 20 18.15C20 16.7914 18.8986 15.69 17.54 15.69C16.1814 15.69 15.08 16.7914 15.08 18.15C15.08 19.5086 16.1814 20.61 17.54 20.61Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M6.46001 20.61C7.81863 20.61 8.92 19.5086 8.92 18.15C8.92 16.7914 7.81863 15.69 6.46001 15.69C5.10139 15.69 4 16.7914 4 18.15C4 19.5086 5.10139 20.61 6.46001 20.61Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                                The Macro Economy of Sri Lanka
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <Link href="#" className="sidebar-item grou">
                                                                <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                                    <path d="M8.15998 22C3.97998 22 3.13998 19.47 4.49998 16.39L8.74998 6.74H8.44998C7.79998 6.74 7.19998 6.48 6.76998 6.05C6.32998 5.62 6.06998 5.02 6.06998 4.37C6.06998 3.07 7.12998 2 8.43998 2H15.55C16.21 2 16.8 2.27 17.23 2.7C17.79 3.26 18.07 4.08 17.86 4.95C17.59 6.03 16.55 6.74 15.44 6.74H15.28L19.5 16.4C20.85 19.48 19.97 22 15.83 22H8.15998Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M5.94 13.12C5.94 13.12 9 13 12 14C15 15 17.83 13.11 17.83 13.11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                                Transparency in government institutions
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <Link href="#" className="sidebar-item grou">
                                                                <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                                    <path d="M13 22H5C3 22 2 21 2 19V11C2 9 3 8 5 8H10V19C10 21 11 22 13 22Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M10.11 4C10.03 4.3 10 4.63 10 5V8H5V6C5 4.9 5.9 4 7 4H10.11Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M14 8V13" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M18 8V13" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M17 17H15C14.45 17 14 17.45 14 18V22H18V18C18 17.45 17.55 17 17 17Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M6 13V17" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M10 19V5C10 3 11 2 13 2H19C21 2 22 3 22 5V19C22 21 21 22 19 22H13C11 22 10 21 10 19Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                                The Finances of SOE
                                                            </Link>
                                                        </li>
                                                    </ul>
                                                </nav>
                                            </div>
                                            <div
                                                className="px-3 py-5 rounded bg-no-repeat bg-center bg-cover"
                                                style={{
                                                    backgroundImage: "url('/assets/images/nav-dropdown-img.jpg')",
                                                    backgroundPosition: "center",
                                                    backgroundRepeat: "no-repeat",
                                                    backgroundSize: "cover"
                                                }}
                                            >

                                                <div className="text-3xl/10 font-family-playfair font-normal text-white">
                                                    <p>
                                                        Discover
                                                        Meaningful Connections
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <Link href="#" className="nav-link">Insights</Link>
                                <Link href="#" className="nav-link">Datasets</Link>
                            </nav>

                            {/* <!-- Search Icon (Desktop) --> */}
                            <div className="relative hidden lg:block mt-2">
                                <button id="search-toggle-desktop" className="search-btn">
                                    <svg className="w-4 h-4 lg:w-6 lg:h-6 text-slate-50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <form action="#" method="get" className="search-form absolute -left-60 mt-2 hidden" id="search-form-desktop">
                                    <input className="w-64 search-input pr-10 px-4" type="search" name="s" placeholder="Search..."
                                    />
                                    <button type="submit" className="absolute right-2.5 top-1/2 transform -translate-y-1/2">
                                        <svg className="w-5 h-5 text-gray-800" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* <!-- Mobile Menu Icon --> */}
                        <div className="lg:hidden flex items-center gap-3.5">
                            {/* <!-- Search Icon (Mobile) --> */}
                            <div className="relative mt-1">
                                <button id="search-toggle-mobile" className="search-btn">
                                    <svg className="w-4 h-4 lg:w-6 lg:h-6 text-slate-50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <form action="#" method="get" className="search-form absolute -right-1/2 mt-2 z-[9999] hidden" id="search-form-mobile">
                                    <input className="w-52 search-input pr-10 px-4" type="search" name="s" placeholder="Search..."
                                    />
                                    <button type="submit" className="absolute right-2.5 top-1/2 transform -translate-y-1/2">
                                        <svg className="w-4 h-4 lg:w-6 lg:h-6 text-slate-50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                            {/* <!-- mobile-menu-toggle --> */}
                            <button id="mobile-menu-toggle" className="mobile-menu-toggle">
                                {/* <!-- Hamburger Icon --> */}
                                <svg className="icon-hamburger h-5 w-5 block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>

                                {/* <!-- Close Icon --> */}
                                <svg className="icon-close h-5 w-5 hidden" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M15.5892 4.41073C15.9147 4.73617 15.9147 5.26381 15.5892 5.58925L5.58925 15.5892C5.26381 15.9147 4.73617 15.9147 4.41073 15.5892C4.0853 15.2638 4.0853 14.7362 4.41073 14.4107L14.4107 4.41073C14.7362 4.0853 15.2638 4.0853 15.5892 4.41073Z" fill="white" />
                                    <path fillRule="evenodd" clipRule="evenodd" d="M4.41073 4.41073C4.73617 4.0853 5.26381 4.0853 5.58925 4.41073L15.5892 14.4107C15.9147 14.7362 15.9147 15.2638 15.5892 15.5892C15.2638 15.9147 14.7362 15.9147 14.4107 15.5892L4.41073 5.58925C4.0853 5.26381 4.0853 4.73617 4.41073 4.41073Z" fill="white" />
                                </svg>
                            </button>

                        </div>
                    </div>

                    {/* <!-- Mobile Menu (optional, hidden initially) --> */}
                    <div id="mobile-menu" className="hidden mobile-menu lg:hidden absolute inset-0 top-16 h-screen w-full bg-[#270015] border-t border-gray-300 z-50 flex flex-col gap-4 px-6 py-6">
                        <Link href="#" className="nav-link">About</Link>

                        {/* <!-- Clickable Dropdown --> */}
                        <div className="relative">
                            <button id="dropdown-btn" className="dropdown-btn nav-link flex items-center">
                                Dashboard
                                <svg className="ml-1.5 w-3 h-3 text-slate-50" xmlns="http://www.w3.org/2000/svg" width="12" height="6" viewBox="0 0 12 6" fill="none">
                                    <path d="M5.99758 4.38275L10.0506 0.329999C10.1806 0.199833 10.3398 0.133166 10.5283 0.129999C10.7168 0.126666 10.8819 0.193332 11.0236 0.329999C11.1652 0.466499 11.2382 0.628666 11.2423 0.8165C11.2465 1.00433 11.1762 1.16908 11.0313 1.31075L6.59758 5.74425C6.51224 5.83275 6.41974 5.8975 6.32008 5.9385C6.22041 5.9795 6.11291 6 5.99758 6C5.88224 6 5.77474 5.9795 5.67508 5.9385C5.57541 5.8975 5.48133 5.83275 5.39283 5.74425L0.959076 1.31075C0.823909 1.17542 0.756742 1.01225 0.757576 0.82125C0.758576 0.63025 0.829909 0.466499 0.971576 0.329999C1.11324 0.193333 1.27674 0.125 1.46208 0.125C1.64724 0.125 1.80808 0.193333 1.94458 0.329999L5.99758 4.38275Z" fill="currentColor" />
                                </svg>
                            </button>
                            <div id="dropdown-menu" className="dropdown-menu hidden">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-slate-600 uppercase font-medium font-family-manrope text-sm/5">dashboards</span>
                                        <nav className="sidebar-fill pt-4" aria-label="Sidebar">
                                            <ul role="list">
                                                <li>
                                                    {/* <!-- Current: "bg-gray-50 text-indigo-600", Default: "text-gray-700 hover:text-indigo-600 hover:bg-gray-50" --> */}
                                                    <Link href="#" className="sidebar-item group">
                                                        <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                            <path d="M12.37 2.15003L21.37 5.75C21.72 5.89 22 6.31 22 6.68V10C22 10.55 21.55 11 21 11H3C2.45 11 2 10.55 2 10V6.68C2 6.31 2.28 5.89 2.63 5.75L11.63 2.15003C11.83 2.07003 12.17 2.07003 12.37 2.15003Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M22 22H2V19C2 18.45 2.45 18 3 18H21C21.55 18 22 18.45 22 19V22Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M4 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M8 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M12 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M16 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M20 18V11" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M1 22H23" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M12 8.5C12.8284 8.5 13.5 7.82843 13.5 7C13.5 6.17157 12.8284 5.5 12 5.5C11.1716 5.5 10.5 6.17157 10.5 7C10.5 7.82843 11.1716 8.5 12 8.5Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                        Government Fiscal Operations
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#" className="sidebar-item grou">
                                                        <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                            <path d="M17.54 8.31001C18.8986 8.31001 20 7.20863 20 5.85001C20 4.49139 18.8986 3.39001 17.54 3.39001C16.1814 3.39001 15.08 4.49139 15.08 5.85001C15.08 7.20863 16.1814 8.31001 17.54 8.31001Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M6.46001 8.31001C7.81863 8.31001 8.92 7.20863 8.92 5.85001C8.92 4.49139 7.81863 3.39001 6.46001 3.39001C5.10139 3.39001 4 4.49139 4 5.85001C4 7.20863 5.10139 8.31001 6.46001 8.31001Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M17.54 20.61C18.8986 20.61 20 19.5086 20 18.15C20 16.7914 18.8986 15.69 17.54 15.69C16.1814 15.69 15.08 16.7914 15.08 18.15C15.08 19.5086 16.1814 20.61 17.54 20.61Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M6.46001 20.61C7.81863 20.61 8.92 19.5086 8.92 18.15C8.92 16.7914 7.81863 15.69 6.46001 15.69C5.10139 15.69 4 16.7914 4 18.15C4 19.5086 5.10139 20.61 6.46001 20.61Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                        The Macro Economy of Sri Lanka
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#" className="sidebar-item grou">
                                                        <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                            <path d="M8.15998 22C3.97998 22 3.13998 19.47 4.49998 16.39L8.74998 6.74H8.44998C7.79998 6.74 7.19998 6.48 6.76998 6.05C6.32998 5.62 6.06998 5.02 6.06998 4.37C6.06998 3.07 7.12998 2 8.43998 2H15.55C16.21 2 16.8 2.27 17.23 2.7C17.79 3.26 18.07 4.08 17.86 4.95C17.59 6.03 16.55 6.74 15.44 6.74H15.28L19.5 16.4C20.85 19.48 19.97 22 15.83 22H8.15998Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M5.94 13.12C5.94 13.12 9 13 12 14C15 15 17.83 13.11 17.83 13.11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                        Transparency in government institutions
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#" className="sidebar-item grou">
                                                        <svg className="sidebar-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                            <path d="M13 22H5C3 22 2 21 2 19V11C2 9 3 8 5 8H10V19C10 21 11 22 13 22Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M10.11 4C10.03 4.3 10 4.63 10 5V8H5V6C5 4.9 5.9 4 7 4H10.11Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M14 8V13" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M18 8V13" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M17 17H15C14.45 17 14 17.45 14 18V22H18V18C18 17.45 17.55 17 17 17Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M6 13V17" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M10 19V5C10 3 11 2 13 2H19C21 2 22 3 22 5V19C22 21 21 22 19 22H13C11 22 10 21 10 19Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                        The Finances of SOE
                                                    </Link>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                    <div
                                        className="px-3 py-5 rounded bg-no-repeat bg-center bg-cover"
                                        style={{
                                            backgroundImage: "url('/assets/images/nav-dropdown-img.jpg')",
                                            backgroundPosition: "center",
                                            backgroundRepeat: "no-repeat",
                                            backgroundSize: "cover"
                                        }}
                                    >

                                        <div className="text-3xl/10 font-family-playfair font-normal text-white">
                                            <p>
                                                Discover
                                                Meaningful Connections
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link href="#" className="nav-link">Insights</Link>
                        <Link href="#" className="nav-link">Datasets</Link>
                    </div>
                </header>
            </div>

            <div className="px-4 pt-3 pb-6">
                <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">Secondary Navigation</h1>

                <div className="secondary-nav">
                    <div className="secondary-nav-wrapper">
                        <div className="secondary-nav-flyout">
                            <div className="secondary-nav-flyout-content">
                                <Link href="#" className="secondary-nav-item">Government Fiscal Operations</Link>
                                <Link href="#" className="secondary-nav-item">Government Fiscal Operations</Link>
                                <Link href="#" className="secondary-nav-item">Government Fiscal Operations</Link>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </nav>
    );
}