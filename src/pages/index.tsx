import { ActionBar } from "@/components/ActionBar";
import { Experiences } from "@/components/Experiences";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { GettingHere } from "@/components/GettingHere";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Place } from "@/components/Place";
import { SafariGuide } from "@/components/SafariGuide";
import { SeasonBanner } from "@/components/SeasonBanner";
import { Seo } from "@/components/Seo";
import { Stays } from "@/components/Stays";
import { TripPlanner } from "@/components/TripPlanner";
import { Trips } from "@/components/Trips";
import { roomRanges, type RoomRange } from "@/lib/stays";

type Props = { ranges: RoomRange[] };

/**
 * Room price ranges are worked out here, at build time, from the private hotel list.
 * Only the ranges reach the page; hotel names never leave the build.
 */
export function getStaticProps(): { props: Props } {
  return { props: { ranges: roomRanges() } };
}

export default function Home({ ranges }: Props) {
  return (
    <>
      <Seo />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SeasonBanner />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Place />
        <Experiences />
        <Trips />
        <Stays ranges={ranges} />
        <SafariGuide />
        <TripPlanner />
        <GettingHere />
        <Faq />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
