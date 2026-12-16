// Site-wide indexing switch. Indexing is enabled ONLY when ALLOW_INDEXING === "true".
// Unset or any other value blocks search engines (fail-safe for staging/dev).
export const isIndexingAllowed = () => process.env.ALLOW_INDEXING === "true";
