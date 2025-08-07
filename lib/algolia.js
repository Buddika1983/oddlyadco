// lib/algolia.js
// import algoliasearch from "algoliasearch";

export const ALGOLIA_APP_ID = "VRW4FSEU3O";
export const ALGOLIA_SEARCH_KEY = "0ea65800a35e4c3be66839d1646abe1b";
export const ALGOLIA_INDEX_NAME = "wp_searchable_posts";

// Fix: export the client as a function to support dynamic imports if needed
let cachedClient = null;

export async function getAlgoliaClient() {
  if (!cachedClient) {
    cachedClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_SEARCH_KEY);
  }
  return cachedClient;
}
