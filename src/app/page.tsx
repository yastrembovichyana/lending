'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import Projects from '@/sections/Projects';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
