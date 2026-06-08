import { BookingSection } from '../components/home/BookingSection';
import {
  bookingContent,
  featuredDishes,
  heroContent,
  navLinks,
  quickInfoItems,
  smallPlates,
  storyContent,
} from '../components/home/content';
import { HeroSection } from '../components/home/HeroSection';
import { MenuSection } from '../components/home/MenuSection';
import { QuickInfoSection } from '../components/home/QuickInfoSection';
import { SiteNav } from '../components/home/SiteNav';
import { StorySection } from '../components/home/StorySection';

export default function Home() {
  return (
    <main>
      <SiteNav brandLabel={heroContent.title} brandMark={heroContent.title.slice(0, 1)} links={navLinks} />
      <HeroSection {...heroContent} />
      <QuickInfoSection items={quickInfoItems} />
      <MenuSection dishes={featuredDishes} smallPlates={smallPlates} />
      <StorySection {...storyContent} />
      <BookingSection {...bookingContent} />
    </main>
  );
}
