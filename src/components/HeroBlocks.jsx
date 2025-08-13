import React from "react";
import Link from "next/link";

export default function HeroBlocks() {
    return (
        <div className="bg-gray-400 h-full">
            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">Hero Blocks</h1>

            <div className="px-4 pt-3 pb-6">

                {/* <!-- Hero Blocks --> */}
                <h2 className="text-white text-2xl text-center border-b mb-6 pb-3 border-white">Hero Blocks (Basic)</h2>

                <div className="hero-block-container hero-basic">
                    <div className="hero-block">

                        {/* <span className="hero-sub-title">who we are</span> */}
                        <h1 className="hero-title">
                            Research Datasets
                        </h1>
                        <div className="space-y-2.5">
                            <p className="hero-paragraph">
                                A dataset is a structured collection of data that is organized and stored for analysis, processing, or reference. Datasets typically consist of related data points grouped into tables, files, or arrays, making it easier to work with them in research, analytics, or machine learning.
                            </p>
                        </div>
                    </div>
                </div>

                {/* <!-- Hero Blocks --> */}
                <h2 className="text-white text-2xl text-center border-b mb-6 mt-14 pb-3 border-white">Hero Blocks (White)</h2>

                <div className="hero-block-container hero-white">
                    <div className="hero-block">
                        {/* <!-- Breadcrumb --> */}
                        <div className="mb-5">
                            <nav className="flex" aria-label="Breadcrumb">
                                <ol role="list" className="breadcrumb">
                                    <li>
                                        <div className="breadcrumb-item">
                                            <Link href="#">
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
                                                <path d="M7.425 16.6L12.8583 11.1667C13.5 10.525 13.5 9.475 12.8583 8.83333L7.425 3.4" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                            </svg>
                                            <Link href="#" className="breadcrumb-current" aria-current="page">Datasets</Link>
                                        </div>
                                    </li>
                                </ol>
                            </nav>
                        </div>

                        {/* <span className="hero-sub-title">who we are</span>  */}
                        <h1 className="hero-title">
                            Sri Lanka - Food Security and Nutrition Indicators
                        </h1>
                        <div className="space-y-2.5">
                            <p className="hero-paragraph">
                                Infrastructure helps determine the success of manufacturing and agricultural activities. Investments in water, sanitation, energy, housing, and transport also improve lives and help reduce poverty. And new information and communication technologies promote growth, improve delivery of health and other services, expand the reach of education, and support social and cultural advances. Data here are compiled from such sources as the International Road Federation, Containerisation International, the International Civil Aviation Organization, the International Energy Association, and the International Telecommunications Union.
                            </p>
                        </div>
                    </div>
                </div>

                {/* <!-- Hero Blocks --> */}
                <h2 className="text-white text-2xl text-center border-b mb-6 mt-14 pb-3 border-white">Hero Blocks (Balck)</h2>

                <div className="hero-block-container hero-black">
                    <div className="hero-block">
                        {/* <!-- Breadcrumb --> */}
                        <div className="mb-5 hero-breadcrumb">
                            <nav className="flex" aria-label="Breadcrumb">
                                <ol role="list" className="breadcrumb">
                                    <li>
                                        <div className="breadcrumb-item">
                                            <Link href="#">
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
                                                <path d="M7.425 16.6L12.8583 11.1667C13.5 10.525 13.5 9.475 12.8583 8.83333L7.425 3.4" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                            </svg>
                                            <Link href="#" className="breadcrumb-current" aria-current="page">Datasets</Link>
                                        </div>
                                    </li>
                                </ol>
                            </nav>
                        </div>

                        <h1 className="hero-title">
                            U.S. Population Projected to Reach 341,145,670 at Midnight EST on January 1
                        </h1>
                        <p className="hero-date">August 24th, 2025</p>
                    </div>
                </div>

                {/* <!-- Hero Blocks --> */}
                <h2 className="text-white text-2xl text-center border-b mb-6 mt-14 pb-3 border-white">Hero Blocks (Cover Image)</h2>

                <div className="relative">
                    <div className="absolute inset-0 bg-black/50 z-10"></div>
                    <div className="hero-block-container hero-cover-img text-center">
                        <div className="hero-block relative z-20">
                            {/* <!-- Breadcrumb --> */}
                            <div className="mb-5 hero-breadcrumb">
                                <nav className="flex" aria-label="Breadcrumb">
                                    <ol role="list" className="breadcrumb">
                                        <li>
                                            <div className="breadcrumb-item">
                                                <Link href="#">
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
                                                    <path d="M7.425 16.6L12.8583 11.1667C13.5 10.525 13.5 9.475 12.8583 8.83333L7.425 3.4" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                </svg>
                                                <Link href="#" className="breadcrumb-current" aria-current="page">Datasets</Link>
                                            </div>
                                        </li>
                                    </ol>
                                </nav>
                            </div>
                            <h1 className="hero-title">
                                U.S. Population Projected to Reach 341,145,670 at Midnight EST on January 1
                            </h1>
                            <p className="hero-date">August 24th, 2025</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}