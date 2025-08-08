import React from "react";
import Link from "next/link";

// Fetch content from dashboard page
async function getDashboardContent() {
  const res = await fetch(
    "https://bpheadlessb418.wpenginepowered.com/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 10 },
      body: JSON.stringify({
        query: `
        query GetDashboardPage {
          page(id: "dashboard", idType: URI) {
            title
            content
          }
        }
      `,
      }),
    }
  );

  const json = await res.json();
  return json?.data?.page;
}

// Fetch repeater cards from home page
async function getDashboardCards() {
  const res = await fetch(
    "https://bpheadlessb418.wpenginepowered.com/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 10 },
      body: JSON.stringify({
        query: `
        {
          page(id: "home", idType: URI) {
            dashboardsCardsSection {
              dashboardsCardsDetails {
                dashboardCardTitle
                dashboardCardDescription
                dashboardCardLink
                dashboardImage {
                  node {
                    sourceUrl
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
  return json?.data?.page?.dashboardsCardsSection?.dashboardsCardsDetails || [];
}

export default async function Page() {
  const [dashboardContent, cards] = await Promise.all([
    getDashboardContent(),
    getDashboardCards(),
  ]);

  const { content } = dashboardContent || {};

  return (
    <main className="bg-white text-gray-900">
      {/* Hero Section */}
      <div
        className="hero-block-container hero-basic pt-36 pb-20 bg-cover bg-center bg-no-repeat text-white text-center"
        style={{ backgroundImage: "url('/images/hero-basic-bg.jpg')" }}
      >
        <div className="mx-auto max-w-5xl px-5 md:px-11 xl:px-16">
          <h1 className="hero-title text-4xl font-bold text-white">
            Economic Dashboards
          </h1>
          {content && (
            <div
              className="prose lg:prose-lg prose-invert mt-4 max-w-3xl text-white"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
        </div>
      </div>

      {/* Repeater Cards Section */}
      {cards.length > 0 && (
        <section className="py-12 md:py-16 xl:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-11 xl:px-16 space-y-10">
            {cards.map((card, index) => (
              <div
                key={index}
                className="border border-slate-400 rounded-lg p-3 lg:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 items-center">
                  {/* Left: Title, Description, Button */}
                  <div>
                    <h2 className="font-family-playfair text-slate-950 text-[40px] leading-snug">
                      {card.dashboardCardTitle}
                    </h2>
                    <p className="font-family-inter mt-2">
                      {card.dashboardCardDescription}
                    </p>
                    {card.dashboardCardLink && (
                      <div className="mt-
