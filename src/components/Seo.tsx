import Head from "next/head";
import { site } from "@/content/site";

type Props = { title?: string; description?: string; path?: string };

export function Seo({ title, description = site.description, path = "/" }: Props) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: trips to Valmiki Tiger Reserve, planned by locals`;
  const url = new URL(path, site.url).toString();
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={new URL("/og.jpg", site.url).toString()} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
