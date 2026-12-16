import { isIndexingAllowed } from "@/lib/indexing";

export default function robots() {
  if (!isIndexingAllowed()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
