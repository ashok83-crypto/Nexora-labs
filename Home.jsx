import Hero from '@/components/home/Hero';
import TechMarquee from '@/components/home/TechMarquee';
import ServicesPreview from '@/components/home/ServicesPreview';
import Workflow from '@/components/home/Workflow';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import PortfolioPreview from '@/components/home/PortfolioPreview';
import FAQ from '@/components/home/FAQ';
import CTA from '@/components/home/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <ServicesPreview />
      <Workflow />
      <WhyChooseUs />
      <Testimonials />
      <PortfolioPreview />
      <FAQ />
      <CTA />
    </>
  );
}