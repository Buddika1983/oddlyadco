import React from "react";
import Image from "next/image";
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
          {/* WP Page Content */}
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
                      <div className="mt-5">
                        <Link
                          href={card.dashboardCardLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-link flex items-center gap-2"
                        >
                          Learn more
                          <svg
                            className="btn-arrow-icon"
                            xmlns="http://www.w3.org/2000/svg"
                            width="15"
                            height="16"
                            viewBox="0 0 15 16"
                            fill="none"
                          >
                            <path
                              d="M12.6068 8.697H1.40378C1.20961 8.697 1.04411 8.62942 0.907276 8.49425C0.770443 8.35892 0.702026 8.19417 0.702026 8C0.702026 7.80583 0.770443 7.64033 0.907276 7.5035C1.04411 7.3665 1.20961 7.298 1.40378 7.298H12.6068L7.49803 2.1895C7.35769 2.049 7.28719 1.885 7.28653 1.6975C7.28586 1.51 7.35894 1.34292 7.50578 1.19625C7.64944 1.05458 7.81419 0.983249 8.00003 0.982249C8.18586 0.981249 8.35219 1.05258 8.49903 1.19625L14.698 7.39525C14.7834 7.48375 14.8473 7.57783 14.8898 7.6775C14.9324 7.77717 14.9538 7.88467 14.9538 8C14.9538 8.11533 14.9324 8.22283 14.8898 8.3225C14.8473 8.42217 14.7834 8.51467 14.698 8.6L8.49903 14.799C8.36053 14.9375 8.19628 15.0083 8.00628 15.0115C7.81628 15.0147 7.64944 14.9438 7.50578 14.799C7.35894 14.6555 7.28553 14.4903 7.28553 14.3033C7.28553 14.1164 7.35894 13.9497 7.50578 13.803L12.6068 8.697Z"
                              fill="currentColor"
                            />
                          </svg>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Right: Image */}
                  <div>
                    {card.dashboardImage?.node?.sourceUrl && (
                      <Image
                        src={card.dashboardImage.node.sourceUrl}
                        alt={card.dashboardCardTitle || "Dashboard Image"}
                        className="w-full h-full object-cover"
                        width="511"
                        height="503"
                        loading="lazy"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
