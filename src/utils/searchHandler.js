/**
 * Formats a search query by trimming whitespace while preserving internal formatting
 * @param {string} query - The raw search query
 * @returns {string} - The formatted query
 */
export function formatQuery(query) {
  if (typeof query !== 'string') {
    return ''
  }
  
  // Trim leading and trailing whitespace only
  return query.trim()
}

/**
 * Builds a Google search URL with proper encoding
 * @param {string} query - The search query to encode
 * @returns {string} - The complete Google search URL
 */
export function buildSearchURL(query) {
  const formattedQuery = formatQuery(query)
  
  // If query is empty, redirect to Google homepage
  if (!formattedQuery) {
    return 'https://www.google.com'
  }
  
  // URL encode the query while preserving internal spaces and special characters
  const encodedQuery = encodeURIComponent(formattedQuery)
  
  return `https://www.google.com/search?q=${encodedQuery}`
}

/**
 * Submits a search by redirecting to Google
 * @param {string} query - The search query
 */
export function submitSearch(query) {
  const searchURL = buildSearchURL(query)
  window.location.href = searchURL
}