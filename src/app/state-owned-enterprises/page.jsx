"use client";

import React, { useEffect, useState } from "react";
import CsvTable from "@/src/components/CsvTable";
import { useRouter } from "next/navigation";

// Tab labels
const tabs = [
  "All Dashboards",
  "Macro Economy",
  "Government Fiscal Operations",
  "Transparency in government institutions",
  "State Owned Enterprises",
];

// Fetch available SOE years
async function fetchSOEYears() {
  const res = await fetch(
    "https://bpheadlessb418.wpenginepowered.com/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
        query GetSOEYears {
          soeYears(first: 100) {
            nodes {
              name
              slug
            }
          }
        }
      `,
      }),
    }
  );
  const json = await res.json();
  return json?.data?.soeYears?.nodes || [];
}

// Fetch SOE posts with CSV URLs and years
async function fetchSOEPosts() {
  const res = await fetch(
    "https://bpheadlessb418.wpenginepowered.com/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
        query GetSOEPosts {
          stateOwnedEnterprises(first: 100) {
            nodes {
              title
              slug
              soeYears {
                nodes {
                  slug
                  name
                }
              }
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
      `,
      }),
    }
  );

  const json = await res.json();
  return (
    json?.data?.stateOwnedEnterprises?.nodes.map((node) => ({
      title: node.title,
      slug: node.slug,
      csvUrl: node.datasetFileGroup?.datasetCsvFile?.node?.mediaItemUrl || null,
      years: node.soeYears?.nodes.map((y) => y.slug) || [],
    })) || []
  );
}

export default function DashboardInnerPage() {
  const [activeTab, setActiveTab] = useState("State Owned Enterprises");
  const [yearOptions, setYearOptions] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [soePosts, setSoePosts] = useState([]);
  const [currentCsvUrl, setCurrentCsvUrl] = useState(null);
  const [currentPostTitle, setCurrentPostTitle] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  // Load years and posts on mount
  useEffect(() => {
    async function load() {
      const years = await fetchSOEYears();
      const sortedYears = years.sort((a, b) => Number(b.name) - Number(a.name));
      setYearOptions(sortedYears);

      // Default year from URL hash or first year
      const urlHash = window.location.hash?.replace("#", "");
      const defaultYear =
        sortedYears.find((y) => y.slug === urlHash)?.slug ||
        sortedYears[0]?.slug;

      setSelectedYear(defaultYear);
      if (defaultYear) router.push(`#${defaultYear}`);

      const posts = await fetchSOEPosts();
      setSoePosts(posts);
    }
    load();
  }, []);

  // Update CSV table when selected year or posts change
  useEffect(() => {
    if (!selectedYear || soePosts.length === 0) return;

    const matchedPost = soePosts.find(
      (post) => post.years.includes(selectedYear) && post.csvUrl
    );

    if (matchedPost) {
      setCurrentCsvUrl(matchedPost.csvUrl);
      setCurrentPostTitle(matchedPost.title);
    } else {
      setCurrentCsvUrl(null);
      setCurrentPostTitle("");
    }

    // Update URL fragment without page reload
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${selectedYear}`);
    }
  }, [selectedYear, soePosts]);

  // Filter year dropdown options based on search input
  const filteredYears = yearOptions.filter((year) =>
    year.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // If filtered list no longer includes the selectedYear, update selectedYear to first filtered option or empty
  useEffect(() => {
    if (!filteredYears.find((y) => y.slug === selectedYear)) {
      setSelectedYear(filteredYears[0]?.slug || "");
    }
  }, [filteredYears, selectedYear]);

  return (
    <main className="bg-white">
      {/* Hero */}
      <div
        className="hero-block-container hero-basic pt-36 pb-20 text-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-basic-bg.jpg')" }}
      ></div>

      {/* Tabs */}
      <div className="bg-white border-b border-black/25">
        <div className="mx-auto max-w-7xl px-5 py-4 flex gap-5 overflow-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded font-medium ${
                activeTab === tab
                  ? "bg-black text-white"
                  : "bg-slate-100 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* State Owned Enterprises Tab Content */}
      {activeTab === "State Owned Enterprises" && (
        <div className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-11">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">
                State Owned Enterprises
              </h2>
              <div className="flex items-center gap-3 w-full max-w-sm">
                {/* Search input */}
                <input
                  type="text"
                  placeholder="Search year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border rounded px-3 py-2 text-sm flex-grow"
                />
                {/* Year dropdown */}
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="border rounded px-3 py-2 text-sm"
                >
                  {filteredYears.length > 0 ? (
                    filteredYears.map((year) => (
                      <option key={year.slug} value={year.slug}>
                        {year.name}
                      </option>
                    ))
                  ) : (
                    <option disabled>No matching years</option>
                  )}
                </select>
              </div>
            </div>

            {/* CSV Table */}
            {currentCsvUrl ? (
              <>
                <h3 className="text-lg font-medium mb-4">
                  Dataset: {currentPostTitle}
                </h3>
                <CsvTable csvUrl={currentCsvUrl} />
              </>
            ) : (
              <p className="text-gray-500 mt-10">
                No CSV dataset found for this year.
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
