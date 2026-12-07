import { nearbyVisitNotes } from '@/data/nearby-visit-notes';
import { expandedGuides } from '@/data/nearby-guide-details';
import { nearbyPath, nearbyPlaces } from '@/data/nearby';
import type { Locale } from '@/i18n/routing';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HistoryTimeline from '@/components/HistoryTimeline';
import RouteSection from '@/components/RouteSection';
import HoursSection from '@/components/HoursSection';
import WeatherSection from '@/components/WeatherSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import ActivitiesSection from '@/components/ActivitiesSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FAQSection from '@/components/FAQSection';
import SourcesSection from '@/components/SourcesSection';
import MapEmbed from '@/components/MapEmbed';
import TopicLinks from '@/components/TopicLinks';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const nearbyLinks = nearbyPlaces.filter(({ slug }) => expandedGuides[slug] || nearbyVisitNotes[slug]?.featured).map(({ slug, name }) => ({
    href: nearbyPath(locale, slug),
    name: name[locale],
  }));

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HistoryTimeline />
        <RouteSection />
        <TopicLinks nearbyLinks={nearbyLinks} />
        <HoursSection />
        <WeatherSection locale={locale} />
        <TicketsSection />
        <TransportSection />
        <FacilitiesSection />
        <ActivitiesSection />
        <Gallery />
        <Reviews />
        <FAQSection />
        <SourcesSection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
