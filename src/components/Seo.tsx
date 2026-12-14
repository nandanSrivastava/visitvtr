import Head from "next/head";
import { site } from "@/content/site";

type Props = { title?: string; description?: string; path?: string };

export function Seo({ title, description = site.description, path = "/" }: Props) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: trips to Valmiki Tiger Reserve, planned by locals`;
  const url = new URL(path, site.url).toString();
  // The share card (public/og.jpg): the logo, the tagline, what we offer and the WhatsApp number.
  // Everything sits in the centre square, which is all WhatsApp shows in small previews.
  const image = new URL("/og.jpg", site.url).toString();
  const imageAlt = `${site.name} logo with "Bihar's only tiger reserve, planned by locals" and our WhatsApp number`;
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
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
    </Head>
  );
}
