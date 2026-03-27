
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/sections/hero';
import { PassionInBoxSection } from '@/components/sections/passion-in-box';
import { AboutUsSection } from '@/components/sections/about-us';
import { HistorySection } from '@/components/sections/history';
import { SpecialtiesMenuSection } from '@/components/sections/specialties-menu';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { PrivateEventsSection } from '@/components/sections/private-events';
import { BranchesSection } from '@/components/sections/branches';
import { GetInTouchSection } from '@/components/sections/get-in-touch';
import { getHomepageCmsData } from '@/lib/cms-api';


export default async function Home() {
  const { sections, banners, featuredDishes, testimonials } = await getHomepageCmsData();
  const visibleSectionTypes = new Set(sections.map((section) => section.section_type));
  const shouldShow = (sectionType: string) =>
    visibleSectionTypes.size === 0 || visibleSectionTypes.has(sectionType);
  const activeBanner =
    banners.find((banner) => banner.status === 'active') ||
    banners[0];

  return (
    <main className="w-full bg-white">
      <Header />
      {shouldShow('hero') && <HeroSection banner={activeBanner} />}
      <PassionInBoxSection />
      <AboutUsSection />
      <HistorySection />
      {shouldShow('featured') && <SpecialtiesMenuSection dishes={featuredDishes} />}
      <BranchesSection />
      <GetInTouchSection />
      <TestimonialsSection testimonials={testimonials} />
      <PrivateEventsSection />
      <Footer />
    </main>
  );
}
