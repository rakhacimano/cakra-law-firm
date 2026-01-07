'use client';
import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import Philosophy from '../components/home/Philosophy';
import Services from '../components/home/Services';
import Team from '../components/home/Team';
import Contact from '../components/home/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Philosophy />
      <Services />
      <Team />
      <Contact />
    </main>
  );
}
