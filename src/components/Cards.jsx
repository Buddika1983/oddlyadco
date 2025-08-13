"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Cards() {
    return (
        <div className="bg-gray-400">
            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">Cards</h1>

            <div className="mx-auto max-w-7xl px-6 pt-3 pb-6">
                <div className="grid grid-cols-1 gap-4">

                    {/* <!-- Card type 1 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards <br /> Card-type - 1</h3>

                        {/* <!-- Card 1 --> */}
                        <Link href="#">
                            <div className="card card-type-1">
                                <div className="card-body">
                                    <div className="flex-1">
                                        <div className="mt-1 block max-w-2xl">
                                            <h2>The Macro Economy of Sri Lanka </h2>
                                            <p>Transparency in government institutions refers to the open and accessible sharing of information about financial activities.</p>
                                        </div>
                                    </div>
                                    <div>
                                        <button className="btn card-btn">
                                            Learn more
                                            <svg className="btn-arrow-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none">
                                                <path d="M12.6068 8.697H1.40378C1.20961 8.697 1.04411 8.62942 0.907276 8.49425C0.770443 8.35892 0.702026 8.19417 0.702026 8C0.702026 7.80583 0.770443 7.64033 0.907276 7.5035C1.04411 7.3665 1.20961 7.298 1.40378 7.298H12.6068L7.49803 2.1895C7.35769 2.049 7.28719 1.885 7.28653 1.6975C7.28586 1.51 7.35894 1.34292 7.50578 1.19625C7.64944 1.05458 7.81419 0.983249 8.00003 0.982249C8.18586 0.981249 8.35219 1.05258 8.49903 1.19625L14.698 7.39525C14.7834 7.48375 14.8473 7.57783 14.8898 7.6775C14.9324 7.77717 14.9538 7.88467 14.9538 8C14.9538 8.11533 14.9324 8.22283 14.8898 8.3225C14.8473 8.42217 14.7834 8.51467 14.698 8.6L8.49903 14.799C8.36053 14.9375 8.19628 15.0083 8.00628 15.0115C7.81628 15.0147 7.64944 14.9438 7.50578 14.799C7.35894 14.6555 7.28553 14.4903 7.28553 14.3033C7.28553 14.1164 7.35894 13.9497 7.50578 13.803L12.6068 8.697Z" fill="currentColor" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <Image className="card-img" src="<?php echo get_template_directory_uri(); ?>/assets/images/card-imgs/card-img-1.jpg" width="300" height="200" alt="card-type-1 img" loading="lazy" />
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 2 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards <br /> Card-type - 2</h3>

                        {/* <!-- Card 2 --> */}
                        <Link href="#">
                            <div className="card card-type-2">
                                <div className="card-body">
                                    <div className="flex-1">
                                        <div className="mt-1 block max-w-2xl">
                                            <h2>Government Fiscal Operations</h2>
                                            <p>Transparency in government institutions refers to the open and accessible sharing of information about financial activities.</p>
                                        </div>
                                    </div>
                                    <div>
                                        <button className="btn card-btn">
                                            Learn more
                                            <svg className="btn-arrow-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none">
                                                <path d="M12.6068 8.697H1.40378C1.20961 8.697 1.04411 8.62942 0.907276 8.49425C0.770443 8.35892 0.702026 8.19417 0.702026 8C0.702026 7.80583 0.770443 7.64033 0.907276 7.5035C1.04411 7.3665 1.20961 7.298 1.40378 7.298H12.6068L7.49803 2.1895C7.35769 2.049 7.28719 1.885 7.28653 1.6975C7.28586 1.51 7.35894 1.34292 7.50578 1.19625C7.64944 1.05458 7.81419 0.983249 8.00003 0.982249C8.18586 0.981249 8.35219 1.05258 8.49903 1.19625L14.698 7.39525C14.7834 7.48375 14.8473 7.57783 14.8898 7.6775C14.9324 7.77717 14.9538 7.88467 14.9538 8C14.9538 8.11533 14.9324 8.22283 14.8898 8.3225C14.8473 8.42217 14.7834 8.51467 14.698 8.6L8.49903 14.799C8.36053 14.9375 8.19628 15.0083 8.00628 15.0115C7.81628 15.0147 7.64944 14.9438 7.50578 14.799C7.35894 14.6555 7.28553 14.4903 7.28553 14.3033C7.28553 14.1164 7.35894 13.9497 7.50578 13.803L12.6068 8.697Z" fill="currentColor" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <Image className="card-img" src="<?php echo get_template_directory_uri(); ?>/assets/images/card-imgs/card-img-2.png" width="300" height="200" alt="card-type-2 img" loading="lazy" />
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 3 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards <br /> Card-type - 3</h3>

                        {/* <!-- Card 3 --> */}
                        <Link href="#">
                            <div className="card card-type-1 card-type-3">
                                <div className="card-body">
                                    <div className="flex-1">
                                        <div className="mt-1 block max-w-2xl">
                                            <h2>Transparency in government institutions</h2>
                                            <p>Transparency in government institutions refers to the open and accessible sharing of information about financial activities.</p>
                                        </div>
                                    </div>
                                    <div>
                                        <button className="btn card-btn">
                                            Learn more
                                            <svg className="btn-arrow-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none">
                                                <path d="M12.6068 8.697H1.40378C1.20961 8.697 1.04411 8.62942 0.907276 8.49425C0.770443 8.35892 0.702026 8.19417 0.702026 8C0.702026 7.80583 0.770443 7.64033 0.907276 7.5035C1.04411 7.3665 1.20961 7.298 1.40378 7.298H12.6068L7.49803 2.1895C7.35769 2.049 7.28719 1.885 7.28653 1.6975C7.28586 1.51 7.35894 1.34292 7.50578 1.19625C7.64944 1.05458 7.81419 0.983249 8.00003 0.982249C8.18586 0.981249 8.35219 1.05258 8.49903 1.19625L14.698 7.39525C14.7834 7.48375 14.8473 7.57783 14.8898 7.6775C14.9324 7.77717 14.9538 7.88467 14.9538 8C14.9538 8.11533 14.9324 8.22283 14.8898 8.3225C14.8473 8.42217 14.7834 8.51467 14.698 8.6L8.49903 14.799C8.36053 14.9375 8.19628 15.0083 8.00628 15.0115C7.81628 15.0147 7.64944 14.9438 7.50578 14.799C7.35894 14.6555 7.28553 14.4903 7.28553 14.3033C7.28553 14.1164 7.35894 13.9497 7.50578 13.803L12.6068 8.697Z" fill="currentColor" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <Image className="card-img" src="<?php echo get_template_directory_uri(); ?>/assets/images/card-imgs/card-img-3.png" width="300" height="200" alt="card-type-3 img" loading="lazy" />
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 4 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards <br /> Card-type - 4</h3>

                        {/* <!-- Card 4 --> */}
                        <Link href="#">
                            <div className="card card-type-1">
                                <div className="card-body">
                                    <div className="flex-1">
                                        <div className="mt-1 block max-w-2xl">
                                            <h2>The Finances of State Owned Enterprises</h2>
                                            <p>Transparency in government institutions refers to the open and accessible sharing of information about financial activities.</p>
                                        </div>
                                    </div>
                                    <div>
                                        <button className="btn card-btn">
                                            Learn more
                                            <svg className="btn-arrow-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none">
                                                <path d="M12.6068 8.697H1.40378C1.20961 8.697 1.04411 8.62942 0.907276 8.49425C0.770443 8.35892 0.702026 8.19417 0.702026 8C0.702026 7.80583 0.770443 7.64033 0.907276 7.5035C1.04411 7.3665 1.20961 7.298 1.40378 7.298H12.6068L7.49803 2.1895C7.35769 2.049 7.28719 1.885 7.28653 1.6975C7.28586 1.51 7.35894 1.34292 7.50578 1.19625C7.64944 1.05458 7.81419 0.983249 8.00003 0.982249C8.18586 0.981249 8.35219 1.05258 8.49903 1.19625L14.698 7.39525C14.7834 7.48375 14.8473 7.57783 14.8898 7.6775C14.9324 7.77717 14.9538 7.88467 14.9538 8C14.9538 8.11533 14.9324 8.22283 14.8898 8.3225C14.8473 8.42217 14.7834 8.51467 14.698 8.6L8.49903 14.799C8.36053 14.9375 8.19628 15.0083 8.00628 15.0115C7.81628 15.0147 7.64944 14.9438 7.50578 14.799C7.35894 14.6555 7.28553 14.4903 7.28553 14.3033C7.28553 14.1164 7.35894 13.9497 7.50578 13.803L12.6068 8.697Z" fill="currentColor" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <Image className="card-img" src="<?php echo get_template_directory_uri(); ?>/assets/images/card-imgs/card-img-4.png" width="300" height="200" alt="card-type-4 img" loading="lazy" />
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 5 --> */}
                    <div className="mt-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards Card-type - 5 (Insight Card)</h3>

                        {/* <!-- Card 5 --> */}
                        <Link href="#" className="card card-type-5">
                            <div>
                                <Image className="card-img" src="<?php echo get_template_directory_uri(); ?>/assets/images/card-imgs/card-img-5.jpg" alt="card-type-5 img" width="100" height="100" loading="lazy" />
                            </div>
                            <div className="card-body">
                                <div className="flex-1">
                                    <span className="card-category">
                                        economy
                                    </span>
                                    <div>
                                        <h2>New research shows 70% of young people with long Covid recover within.</h2>
                                        <p>Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.</p>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <div className="date-info">
                                        <time datetime="2025-08-24">24th August 2025</time>
                                    </div>
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 6 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards Card-type - 6 (Datesets Card)</h3>

                        {/* <!-- Card 6 --> */}
                        <Link href="#" className="card card-type-6">
                            <div className="card-body">
                                <div className="flex-1">
                                    <div>
                                        <h2>Pre-Trained Model</h2>
                                        <p>By comparison, just before the nation’s independence nearly 250 years ago, the 13 colonies had about 2.5 million residents. The projected world population on January 1, 2025, is 8,092,034,511, up 71,178,087 (0.89%) from New Year’s Day 2024. During January 2025, 4.2 births and 2.0 deaths are expected worldwide every second.</p>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <div className="date-info">
                                        {/* <!-- Left section --> */}
                                        <div className="pdf-btn">
                                            <svg className="pdf-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M9.04039 17.5885H14.9719C15.1626 17.5885 15.3264 17.5201 15.4634 17.3832C15.6006 17.2464 15.6691 17.0817 15.6691 16.889C15.6691 16.6963 15.6006 16.5316 15.4634 16.3947C15.3264 16.2579 15.1626 16.1895 14.9719 16.1895H9.04039C8.84606 16.1895 8.68131 16.2582 8.54614 16.3957C8.41081 16.5332 8.34314 16.6977 8.34314 16.889C8.34314 17.0802 8.41081 17.2445 8.54614 17.382C8.68131 17.5197 8.84606 17.5885 9.04039 17.5885ZM9.04039 13.6287H14.9719C15.1626 13.6287 15.3264 13.5603 15.4634 13.4235C15.6006 13.2867 15.6691 13.1219 15.6691 12.9292C15.6691 12.7367 15.6006 12.572 15.4634 12.435C15.3264 12.2982 15.1626 12.2297 14.9719 12.2297H9.04039C8.84606 12.2297 8.68131 12.2986 8.54614 12.4362C8.41081 12.5737 8.34314 12.7381 8.34314 12.9292C8.34314 13.1206 8.41081 13.285 8.54614 13.4225C8.68131 13.56 8.84606 13.6287 9.04039 13.6287ZM6.38639 21.298C5.91372 21.298 5.51147 21.1321 5.17964 20.8002C4.84764 20.4682 4.68164 20.066 4.68164 19.5935V4.4065C4.68164 3.934 4.84764 3.53175 5.17964 3.19975C5.51147 2.86791 5.91439 2.702 6.38839 2.702H13.5421C13.7688 2.702 13.9869 2.74541 14.1964 2.83224C14.4057 2.91908 14.5909 3.04116 14.7519 3.1985L18.8084 7.24875C18.9694 7.40925 19.0946 7.595 19.1839 7.806C19.2734 8.01716 19.3181 8.23691 19.3181 8.46525V19.5912C19.3181 20.0652 19.1521 20.4682 18.8201 20.8002C18.4883 21.1321 18.0861 21.298 17.6134 21.298H6.38639ZM13.5604 7.60375V4.10099H6.38839C6.31139 4.10099 6.24089 4.133 6.17689 4.197C6.11272 4.26116 6.08064 4.33174 6.08064 4.40874V19.5912C6.08064 19.6682 6.11272 19.7388 6.17689 19.803C6.24089 19.867 6.31139 19.899 6.38839 19.899H17.6114C17.6884 19.899 17.7589 19.867 17.8229 19.803C17.8871 19.7388 17.9191 19.6682 17.9191 19.5912V8.4595H14.4164C14.1772 8.4595 13.9748 8.37666 13.8091 8.211C13.6433 8.04533 13.5604 7.84291 13.5604 7.60375Z" fill="currentColor" />
                                            </svg>
                                            <span>csv, json, xml, excel</span>
                                        </div>

                                        {/* <!-- Right section --> */}
                                        <time>Updated 12 hours ago</time>
                                    </div>
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 7 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards Card-type - 7 (Download Card download icon)</h3>

                        {/* <!-- Card 7 --> */}
                        <Link href="#" className="card card-type-7">
                            <div className="card-body">
                                {/* <!-- text --> */}
                                <div className="flex-1">
                                    <div>
                                        <h2>PDF</h2>
                                        <p>You can access your file via PDF</p>
                                    </div>
                                </div>

                                {/* <!-- download icon --> */}
                                <div className="download-icon">
                                    <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                        <path d="M21 15.5V19.5C21 20.0304 20.7893 20.5391 20.4142 20.9142C20.0391 21.2893 19.5304 21.5 19 21.5H5C4.46957 21.5 3.96086 21.2893 3.58579 20.9142C3.21071 20.5391 3 20.0304 3 19.5V15.5M7 10.5L12 15.5M12 15.5L17 10.5M12 15.5V3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 7 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards Card-type - 7 (Download Card with loading icon)</h3>

                        {/* <!-- Card 7 --> */}
                        <Link href="#" className="card card-type-7">
                            <div className="card-body">
                                {/* <!-- text --> */}
                                <div className="flex-1">
                                    <div>
                                        <h2>PDF</h2>
                                        <p>You can access your file via PDF</p>
                                    </div>
                                </div>

                                {/* <!-- download icon --> */}
                                <div className="download-icon">
                                    <Image className="icon" src="<?php echo get_template_directory_uri(); ?>/assets/images/card-imgs/download-loading-icon.png" alt="Download Icon" width="24" height="24" loading="lazy" />
                                </div>
                            </div>
                        </Link>

                    </div>

                </div>

                <div className="grid grid-cols-1 gap-4 my-20">
                    {/* <!-- Card type 8 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards Card-type - 8 (Download Large Card)</h3>

                        {/* <!-- Card 8 --> */}
                        <Link href="#" className="card card-type-8">
                            <div className="card-body">
                                {/* <!-- text --> */}
                                <div className="flex-1">
                                    <div>
                                        <span>Statistical release 28 September 2023</span>
                                        <h2>Digital Health Maturity Data 2023</h2>
                                        <p>Download Country-Level Digital Health Indicators for Analysis and Reporting</p>
                                    </div>
                                </div>

                                {/* <!-- download icon --> */}
                                <div className="download-icon">
                                    <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                        <path d="M21 15.5V19.5C21 20.0304 20.7893 20.5391 20.4142 20.9142C20.0391 21.2893 19.5304 21.5 19 21.5H5C4.46957 21.5 3.96086 21.2893 3.58579 20.9142C3.21071 20.5391 3 20.0304 3 19.5V15.5M7 10.5L12 15.5M12 15.5L17 10.5M12 15.5V3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </Link>

                    </div>

                    {/* <!-- Card type 8 --> */}
                    <div className="my-20">
                        <h3 className="text-white text-xl text-center border-b mb-6 pb-3 border-white">Component Cards Card-type - 8 (Download Large Card with loading icon)</h3>

                        {/* <!-- Card 8 --> */}
                        <Link href="#" className="card card-type-8">
                            <div className="card-body">
                                {/* <!-- text --> */}
                                <div className="flex-1">
                                    <div>
                                        <span>Statistical release 28 September 2023</span>
                                        <h2>Digital Health Maturity Data 2023</h2>
                                        <p>Download Country-Level Digital Health Indicators for Analysis and Reporting</p>
                                    </div>
                                </div>

                                {/* <!-- download icon --> */}
                                <div className="download-icon">
                                    <Image className="icon" src="<?php echo get_template_directory_uri(); ?>/assets/images/card-imgs/download-loading-icon.png" alt="Download Icon" width="24" height="24" loading="lazy" />
                                </div>
                            </div>
                        </Link>

                    </div>

                </div>
            </div>

        </div>
    );
}
