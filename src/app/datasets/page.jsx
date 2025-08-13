"use client";
import React, { useEffect, useState } from "react";
import SearchInput from "../../components/SearchInput";
import Link from "next/link";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import CsvDownloader from "@/lib/utils/downloadUtils";
dayjs.extend(relativeTime);

const POSTS_PER_PAGE = 4; // Moved to top so it can be used anywhere

async function fetchDatasetCategories() {
    const res = await fetch("https://bpheadlessb418.wpenginepowered.com/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            query: `
        {
          datasetCategories {
            nodes {
              name
              slug
            }
          }
        }
      `,
        }),
    });
    const json = await res.json();
    return json.data.datasetCategories.nodes;
}

async function fetchAllDatasetsByCategory(slug) {
    const isAll = slug === "all";
    const query = isAll
        ? `
      {
        dataSets(first: 1000) {
          nodes {
            id
            title
            excerpt(format: RENDERED)
            slug
            date
            modified
            datasetFileGroup {
              datasetCsvFile {
                node {
                  mediaItemUrl
                }
              }
            }
          }
        }
      }
    `
        : `
      query GetCategoryDatasets($slug: ID!) {
        datasetCategory(id: $slug, idType: SLUG) {
          dataSets(first: 1000) {
            nodes {
              id
              title
              excerpt(format: RENDERED)
              slug
              date
              modified
              datasetFileGroup {
                datasetCsvFile {
                  node {
                    mediaItemUrl
                  }
                }
              }
            }
          }
        }
      }
    `;

    const variables = isAll ? {} : { slug };

    const res = await fetch("https://bpheadlessb418.wpenginepowered.com/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables }),
    });

    const json = await res.json();
    return isAll
        ? json.data.dataSets.nodes
        : json.data.datasetCategory?.dataSets?.nodes || [];
}

function timeAgo(dateString) {
    if (!dateString) return "Updated Recently";
    return `Updated ${dayjs(dateString).fromNow()}`;
}

function updateUrl(category, page) {
    history.pushState(null, "", `/datasets/${category}&page=${page}`);
}

function getUrlParams() {
    const hash = window.location.hash.replace("#", "");
    const params = new URLSearchParams(hash);
    return {
        category: params.get("category") || "all",
        page: parseInt(params.get("page") || "1", 10),
    };
}

export default function DatasetLandingPage() {
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState("all");
    const [datasets, setDatasets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(datasets.length / POSTS_PER_PAGE);
    const paginatedItems = datasets.slice(
        (currentPage - 1) * POSTS_PER_PAGE,
        currentPage * POSTS_PER_PAGE
    );

    // Calculate results display numbers
    const startResult = datasets.length > 0 ? (currentPage - 1) * POSTS_PER_PAGE + 1 : 0;
    const endResult = Math.min(currentPage * POSTS_PER_PAGE, datasets.length);
    const totalResults = datasets.length;

    useEffect(() => {
        fetchDatasetCategories().then(setCategories);

        const { category, page } = getUrlParams();
        setActiveCategory(category);
        setCurrentPage(page);
        fetchAllDatasetsByCategory(category).then((data) => {
            setDatasets(data);
            setLoading(false);
        });

        const onHashChange = () => {
            const { category, page } = getUrlParams();
            setActiveCategory(category);
            setCurrentPage(page);
            setLoading(true);
            fetchAllDatasetsByCategory(category).then((data) => {
                setDatasets(data);
                setLoading(false);
            });
        };

        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    const handleCategoryChange = async (slug) => {
        if (slug !== activeCategory) {
            setActiveCategory(slug);
            setLoading(true);
            const data = await fetchAllDatasetsByCategory(slug);
            setDatasets(data);
            setCurrentPage(1);
            updateUrl(slug, 1);
            setLoading(false);
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            updateUrl(activeCategory, newPage);
        }
    };

    return (
        <main className="bg-gray-100 min-h-screen py-12">
            <div
                className="hero-block-container hero-basic pt-36 pb-20 bg-cover bg-center bg-no-repeat text-white text-center"
                style={{ backgroundImage: "url('/images/hero-basic-bg.jpg')" }}
            >
                <div className="hero-block max-w-4xl mx-auto">
                    <h1 className="hero-title text-4xl font-bold">Explore Datasets</h1>
                    <p className="hero-paragraph mt-4">
                        Browse structured data organized by categories to support research,
                        analytics, or insights.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto py-12">
                <SearchInput placeholder="Search datasets..." />
                <div className="flex flex-wrap gap-4 justify-center mb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat.slug}
                            onClick={() => handleCategoryChange(cat.slug)}
                            className={`px-4 py-2 rounded-full border ${activeCategory === cat.slug
                                ? "bg-black text-white"
                                : "bg-white text-black"
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <p className="text-center text-gray-500">Loading datasets...</p>
                ) : paginatedItems.length === 0 ? (
                    <p className="text-center text-gray-500">
                        No datasets found in this category.
                    </p>
                ) : (
                    <>
                        <div className="bg-white py-12 md:py-16 xl:py-20">
                            <div className="mx-auto max-w-7xl px-5 md:px-11 xl:px-16">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                                    {paginatedItems.map((item, i) => (
                                        <div
                                            key={i}
                                            className="border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col justify-between"
                                        >
                                            <Link
                                                href={`/datasets/${item.slug}`}
                                                className="p-6 flex flex-col flex-grow"
                                            >
                                                <div className="flex-1">
                                                    <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                                        {item.title}
                                                    </h2>
                                                    <div
                                                        className="text-sm text-gray-600 line-clamp-3"
                                                        dangerouslySetInnerHTML={{ __html: item.excerpt }}
                                                    />
                                                </div>
                                            </Link>
                                            <div className="p-6 pt-0 mt-auto flex items-center justify-between text-sm text-gray-500">
                                                <div className="flex items-center space-x-2">
                                                    {item?.datasetFileGroup?.datasetCsvFile?.node?.mediaItemUrl && (
                                                        <svg
                                                            className="w-5 h-5 text-gray-400"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                        >
                                                            <path
                                                                d="M9.04039 17.5885H14.9719C15.1626 17.5885 15.3264 17.5201 15.4634 17.3832C15.6006 17.2464 15.6691 17.0817 15.6691 16.889C15.6691 16.6963 15.6006 16.5316 15.4634 16.3947C15.3264 16.2579 15.1626 16.1895 14.9719 16.1895H9.04039C8.84606 16.1895 8.68131 16.2582 8.54614 16.3957C8.41081 16.5332 8.34314 16.6977 8.34314 16.889C8.34314 17.0802 8.41081 17.2445 8.54614 17.382C8.68131 17.5197 8.84606 17.5885 9.04039 17.5885ZM9.04039 13.6287H14.9719C15.1626 13.6287 15.3264 13.5603 15.4634 13.4235C15.6006 13.2867 15.6691 13.1219 15.6691 12.9292C15.6691 12.7367 15.6006 12.572 15.4634 12.435C15.3264 12.2982 15.1626 12.2297 14.9719 12.2297H9.04039C8.84606 12.2297 8.68131 12.2986 8.54614 12.4362C8.41081 12.5737 8.34314 12.7381 8.34314 12.9292C8.34314 13.1206 8.41081 13.285 8.54614 13.4225C8.68131 13.56 8.84606 13.6287 9.04039 13.6287ZM6.38639 21.298C5.91372 21.298 5.51147 21.1321 5.17964 20.8002C4.84764 20.4682 4.68164 20.066 4.68164 19.5935V4.4065C4.68164 3.934 4.84764 3.53175 5.17964 3.19975C5.51147 2.86791 5.91439 2.702 6.38839 2.702H13.5421C13.7688 2.702 13.9869 2.74541 14.1964 2.83224C14.4057 2.91908 14.5909 3.04116 14.7519 3.1985L18.8084 7.24875C18.9694 7.40925 19.0946 7.595 19.1839 7.806C19.2734 8.01716 19.3181 8.23691 19.3181 8.46525V19.5912C19.3181 20.0652 19.1521 20.4682 18.8201 20.8002C18.4883 21.1321 18.0861 21.298 17.6134 21.298H6.38639ZM13.5604 7.60375V4.10099H6.38839C6.31139 4.10099 6.24089 4.133 6.17689 4.197C6.11272 4.26116 6.08064 4.33174 6.08064 4.40874V19.5912C6.08064 19.6682 6.11272 19.7388 6.17689 19.803C6.24089 19.867 6.31139 19.899 6.38839 19.899H17.6114C17.6884 19.899 17.7589 19.867 17.8229 19.803C17.8871 19.7388 17.9191 19.6682 17.9191 19.5912V8.4595H14.4164C14.1772 8.4595 13.9748 8.37666 13.8091 8.211C13.6433 8.04533 13.5604 7.84291 13.5604 7.60375Z"
                                                                fill="currentColor"
                                                            />
                                                        </svg>
                                                    )}
                                                    {item?.datasetFileGroup?.datasetCsvFile?.node?.mediaItemUrl && (
                                                        <CsvDownloader />
                                                    )}
                                                </div>
                                                <Link
                                                    href={`/datasets/${item.slug}`}>
                                                    <span className="text-xs text-gray-400">
                                                        {timeAgo(item.modified)}
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-10">
                            {/* Left side: showing results */}
                            <p className="text-sm text-gray-500">
                                Showing {startResult} to {endResult} of {totalResults} results
                            </p>

                            {/* Right side: pagination */}
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className={`px-4 py-2 border rounded ${currentPage === 1
                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        : "bg-white text-black"
                                        }`}
                                >
                                    Prev
                                </button>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                                    <button
                                        key={num}
                                        onClick={() => handlePageChange(num)}
                                        className={`px-4 py-2 border rounded ${currentPage === num
                                            ? "bg-black text-white"
                                            : "bg-white text-black"
                                            }`}
                                    >
                                        {num}
                                    </button>
                                ))}
                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className={`px-4 py-2 border rounded ${currentPage === totalPages
                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        : "bg-white text-black"
                                        }`}
                                >
                                    Next
                                </button>
                            </div>
                        </div>

                    </>
                )}
            </div>
        </main>
    );
}
