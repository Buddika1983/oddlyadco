import React from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
import {
  downloadAsPdf,
  downloadAsExcel,
  downloadCsv,
} from "@/lib/utils/downloadUtils";

// --- GraphQL Fetch Functions ---
async function getHomePageData() {
  const res = await fetch("https://bpheadlessb418.wpenginepowered.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    next: { revalidate: 10 },
    body: JSON.stringify({
      query: `
        query GetHomePage {
          page(id: "home", idType: URI) {
            homeHeroSection {
              homeHeroTitle
              homeHeroDescription
            }
            homeAiIntroSection {
              homeAiText
            }
            homeDashboardImageSection {
              homeDashboardImage {
                node {
                  sourceUrl
                  altText
                }
              }
            }
            dashboardsCardsSection {
              dashboardsCardsDetails {
                dashboardCardTitle
                dashboardCardDescription
                dashboardCardLink
                dashboardImage {
                  node {
                    sourceUrl
                    altText
                  }
                }
              }
            }
          }
        }
      `,
    }),
  });

  const json = await res.json();
  return json?.data?.page;
}

async function getInsights() {
  try {
    const res = await fetch("https://bpheadlessb418.wpenginepowered.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 60 },
      body: JSON.stringify({
        query: `
          query GetInsights {
            insights(first: 3) {
              nodes {
                id
                title
                excerpt(format: RENDERED)
                date
                slug
                featuredImage {
                  node {
                    sourceUrl
                    altText
                  }
                }
              }
            }
          }
        `,
      }),
    });

    const json = await res.json();
    return json?.data?.insights?.nodes || [];
  } catch (error) {
    console.error("GraphQL Fetch Error (Insights):", error);
    return [];
  }
}

async function getDatasets() {
  try {
    const res = await fetch("https://bpheadlessb418.wpenginepowered.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 60 },
      body: JSON.stringify({
        query: `
          query GetAllDataSets {
            dataSets(first: 6) {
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
        `,
      }),
    });

    const json = await res.json();
    return json?.data?.dataSets?.nodes || [];
  } catch (error) {
    console.error("GraphQL Fetch Error (Datasets):", error);
    return [];
  }
}

function timeAgo(dateString) {
  const now = new Date();
  const past = new Date(dateString);
  const seconds = Math.floor((now - past) / 1000);

  if (seconds < 60) return `Updated just now`;

  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `Updated ${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
  }
}

// --- Page Component ---
export default async function Home() {
  const [data, insights, datasets] = await Promise.all([
    getHomePageData(),
    getInsights(),
    getDatasets(),
  ]);

  const hero = data?.homeHeroSection;
  const title = hero?.homeHeroTitle;
  const description = hero?.homeHeroDescription;
  const aiText = data?.homeAiIntroSection?.homeAiText;
  const dashboards = data?.dashboardsCardsSection?.dashboardsCardsDetails || [];
  const dashboardBgImage = data?.homeDashboardImageSection?.homeDashboardImage?.node?.sourceUrl;

  return (
    <>
      {/* Render UI here using the fetched data */}
      <div className="p-10 text-center text-xl font-bold">
        This is the placeholder. Replace this with your full UI code as pasted before.
      </div>
    </>
  );
}
