
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import AppScreenshots from '@/components/AppScreenshots';
import Hardware from '@/components/Hardware';
import Support from '@/components/Support';

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <Features />
      <HowItWorks />
      <AppScreenshots />
      <Hardware />
      <Support />
    </div>
  );
}
