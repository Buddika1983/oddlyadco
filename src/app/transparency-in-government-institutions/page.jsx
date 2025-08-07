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

// Fetch available Government Transparency years
async function fetchTransparencyYears() {
  const res = await fetch(
    "https://bpheadlessb418.wpenginepowered.com/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
                query GetTransparencyYears {
          governmentTransparencyYears(first: 100) {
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
  return json?.data?.governmentTransparencyYears?.nodes || [];
}

// Fetch Government Transparency posts with CSV URLs and years
async function fetchTransparencyPosts() {
  const res = await fetch(
    "https://bpheadlessb418.wpenginepowered.com/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
        query GetTransparencyPosts {
  governmentTransparencies(first: 1000) {
    nodes{
            title
      slug
      governmentTransparencyYears {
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
    json?.data?.governmentTransparencies?.nodes.map((node) => ({
      title: node.title,
      slug: node.slug,
      csvUrl: node.datasetFileGroup?.datasetCsvFile?.node?.mediaItemUrl || null,
      years: node.governmentTransparencyYears?.nodes.map((y) => y.slug) || [],
    })) || []
  );
}

export default function DashboardInnerPage() {
  const [activeTab, setActiveTab] = useState(
    "Transparency in government institutions"
  );
  const [yearOptions, setYearOptions] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [transparencyPosts, setTransparencyPosts] = useState([]);
  const [currentCsvUrl, setCurrentCsvUrl] = useState(null);
  const [currentPostTitle, setCurrentPostTitle] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  useEffect(() => {
    async function load() {
      const years = await fetchTransparencyYears();
      const sortedYears = years.sort((a, b) => Number(b.name) - Number(a.name));
      setYearOptions(sortedYears);

      const urlHash = window.location.hash?.replace("#", "");
      const defaultYear =
        sortedYears.find((y) => y.slug === urlHash)?.slug ||
        sortedYears[0]?.slug;

      setSelectedYear(defaultYear);
      if (defaultYear) router.push(`#${defaultYear}`);

      const posts = await fetchTransparencyPosts();
      setTransparencyPosts(posts);
    }
    load();
  }, []);

  useEffect(() => {
    if (!selectedYear || transparencyPosts.length === 0) return;

    const matchedPost = transparencyPosts.find(
      (post) => post.years.includes(selectedYear) && post.csvUrl
    );

    if (matchedPost) {
      setCurrentCsvUrl(matchedPost.csvUrl);
      setCurrentPostTitle(matchedPost.title);
    } else {
      setCurrentCsvUrl(null);
      setCurrentPostTitle("");
    }

    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${selectedYear}`);
    }
  }, [selectedYear, transparencyPosts]);

  const filteredYears = yearOptions.filter((year) =>
    year.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
              className={`px-4 py-2 rounded font-medium ${activeTab === tab
                ? "bg-black text-white"
                : "bg-slate-100 hover:bg-slate-200"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Transparency in government institutions Tab Content */}
      {activeTab === "Transparency in government institutions" && (
        <div className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-11">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">
                Transparency in government institutions
              </h2>
              <div className="flex items-center gap-3 w-full max-w-sm">
                <input
                  type="text"
                  placeholder="Search year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border rounded px-3 py-2 text-sm flex-grow"
                />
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
