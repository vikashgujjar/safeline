import React from 'react';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import StatsBand from '@/components/StatsBand';
import WhyUs from '@/components/WhyUs';
import About from '@/components/About';
import Services from '@/components/Services';
import Promo from '@/components/Promo';
import CTABand from '@/components/CTABand';
import Solutions from '@/components/Solutions';
import Testimonials from '@/components/Testimonials';
import Map from '@/components/Map';
import Locations from '@/components/Locations';
import BranchSection from '@/components/BranchSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import PricingTable from '@/components/PricingTable';
import WhyChooseUs from '@/components/WhyChooseUs';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  return (
    <main>
      <TopBar />
      <Header />
      <Hero />
      <StatsBand />
      <About />
      <Services />
      <WhyUs />
      <WhyChooseUs />
      <PricingTable />
      <Promo />
      <CTABand />
      <Solutions />
      <Testimonials />
      <FAQSection />
      {/* <Map /> */}
      {/* <Locations /> */}
      <BranchSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
