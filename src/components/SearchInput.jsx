"use client";

import { useState } from "react";
import { getAlgoliaClient, ALGOLIA_INDEX_NAME } from "@/lib/algolia";
import { useRouter } from "next/navigation";

export default function SearchInput({ placeholder = "Search..." }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const router = useRouter();

    async function handleInputChange(e) {
        const value = e.target.value;
        setQuery(value);

        if (!value.trim()) {
            setResults([]);
            setShowDropdown(false);
            return;
        }

        try {
            const client = getAlgoliaClient(); // ✅ No need to await
            const index = client.initIndex(ALGOLIA_INDEX_NAME);
            const { hits } = await index.search(value, { hitsPerPage: 5 });
            setResults(hits);
            setShowDropdown(true);
        } catch (error) {
            console.error("Algolia search error:", error);
        }
    }

    function handleSelect(slug) {
        setQuery("");
        setShowDropdown(false);
        router.push(`/post/${slug}`);
    }

    function handleBlur() {
        // Delay hiding to allow click on dropdown
        setTimeout(() => setShowDropdown(false), 150);
    }

    return (
        <div className="relative w-full pb-8">
            <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder={placeholder}
                onBlur={handleBlur}
                onFocus={() => {
                    if (results.length > 0) setShowDropdown(true);
                }}
                className="w-full pl-10 pr-4 py-3 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent search-input"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 20 20"
                >
                    <path
                        d="M9.583 17.5c4.372 0 7.917-3.544 7.917-7.917S13.955 1.667 9.583 1.667 1.667 5.211 1.667 9.583 5.211 17.5 9.583 17.5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M18.333 18.333 16.667 16.667"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            {showDropdown && results.length > 0 && (
                <ul className="absolute z-10 w-full bg-white border border-gray-200 shadow mt-2 rounded max-h-64 overflow-y-auto">
                    {results.map((hit) => (
                        <li
                            key={hit.objectID}
                            onMouseDown={() => handleSelect(hit.post_slug)}
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        >
                            {hit.post_title}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
