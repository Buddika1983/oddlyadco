import Image from "next/image";
import Link from "next/link";
import CsvTable from "@/src/components/CsvTable";
import DownloadCards from "@/src/components/DownloadCards";

export const revalidate = false;

export default async function DatasetPage({ params }) {
  const slug = params.slug;

  const fetchData = async (query, variables = {}) => {
    const res = await fetch("https://bpheadlessb418.wpenginepowered.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 10 },
    });
    return res.json();
  };

  const datasetQuery = `
    query GetDatasetBySlug($slug: ID!) {
      dataSet(id: $slug, idType: SLUG) {
        title
        excerpt
        date
        slug
        content
        datasetFileGroup {
          datasetCsvFile {
            node {
              file
              mediaItemUrl
            }
          }
        }
      }
    }
  `;

  const relatedQuery = `
    query GetAllDatasets {
      dataSets(first: 4) {
        nodes {
          title
          slug
          excerpt
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  `;

  const datasetData = await fetchData(datasetQuery, { slug });
  const relatedData = await fetchData(relatedQuery);

  const dataset = datasetData?.data?.dataSet;
  const relatedDatasets = relatedData?.data?.dataSets?.nodes?.filter(ds => ds.slug !== slug) || [];

  if (!dataset) {
    return <div className="p-10 text-center text-lg text-red-500">Dataset not found for slug: {slug}</div>;
  }

  const { title, content, datasetFileGroup } = dataset;
  const csvUrl = datasetFileGroup?.datasetCsvFile?.node?.mediaItemUrl;

  return (
    <section className="max-w-5xl mx-auto px-4 py-16 mt-10">
      {/* Main content */}
      <div className="bg-white rounded-lg shadow-md mb-8">
        <div className="p-8">
          <nav className="flex mb-5" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-gray-500 text-sm">
              <li>
                <Link href="/" className="hover:text-gray-700 flex items-center">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-1">
                    <path fillRule="evenodd" d="M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z" clipRule="evenodd" />
                  </svg>
                  <span className="sr-only">Home</span>
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <svg width="20" height="20" fill="none" className="w-4 h-4 mx-2">
                    <path d="M7.425 16.6L12.858 11.167C13.5 10.525 13.5 9.475 12.858 8.833L7.425 3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <Link href="/datasets" className="text-gray-700 font-medium">Datasets</Link>
                </div>
              </li>
            </ol>
          </nav>

          <h1 className="text-4xl font-serif font-semibold mb-4 text-gray-900 max-w-2xl">{title}</h1>
          <div className="space-y-2.5 max-w-2xl">
            {content && <div className="prose prose-lg max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: content }} />}
          </div>
        </div>
      </div>

      {/* Download Cards (Client Component) */}
      <DownloadCards csvUrl={csvUrl} slug={slug} />

      {/* CSV Table */}
      {csvUrl ? (
        <div className="mt-16">
          <CsvTable csvUrl={csvUrl} />
        </div>
      ) : (
        <p className="text-red-500 mt-10">No CSV file found for this dataset.</p>
      )}

      {/* Related Datasets */}
      {relatedDatasets.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Related Datasets</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedDatasets.map((ds) => (
              <Link
                href={`/datasets/${ds.slug}`}
                key={ds.slug}
                className="group block rounded-lg border border-gray-200 hover:shadow-md transition bg-white overflow-hidden"
              >
                {ds.featuredImage?.node?.sourceUrl && (
                  <div className="h-48 relative">
                    <Image src={ds.featuredImage.node.sourceUrl} alt={ds.featuredImage.node.altText || ds.title} fill className="object-cover" />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">{ds.title}</h3>
                  <div className="text-gray-600 text-sm mt-2 line-clamp-3" dangerouslySetInnerHTML={{ __html: ds.excerpt }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
