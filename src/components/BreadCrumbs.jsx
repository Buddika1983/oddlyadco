"use client";
import React from "react";
import Link from "next/link";

export default function Breadcrumb() {
    return (
        <div className="bg-white text-center">
            <div className="pb-20">
                <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">Breadcrumb</h1>
                <div className="flex flex-wrap justify-center gap-4">
                    <nav className="flex" aria-label="Breadcrumb">
                        <ol role="list" className="breadcrumb">
                            <li>
                                <div className="breadcrumb-item">
                                    <Link href="#" className="text-slate-600 hover:text-slate-500">
                                        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" data-slot="icon">
                                            <path fill-rule="evenodd" d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z" clip-rule="evenodd" />
                                        </svg>
                                        <span className="sr-only">Home</span>
                                    </Link>
                                </div>
                            </li>
                            <li>
                                <div className="breadcrumb-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M7.425 16.6L12.8583 11.1667C13.5 10.525 13.5 9.475 12.8583 8.83333L7.425 3.4" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <Link href="#">Projects</Link>
                                </div>
                            </li>
                            <li>
                                <div className="breadcrumb-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M7.425 16.6L12.8583 11.1667C13.5 10.525 13.5 9.475 12.8583 8.83333L7.425 3.4" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <Link href="#" className="breadcrumb-current" aria-current="page">Project Nero</Link>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>

    );
}
