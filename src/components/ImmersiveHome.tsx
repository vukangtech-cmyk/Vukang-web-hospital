import React, { Suspense, lazy } from 'react';
import Hero from './immersive/Hero';
import EnvironmentSection from './immersive/EnvironmentSection';
const TechSection = lazy(() => import('./immersive/TechSection'));
const AnatomySection = lazy(() => import('./immersive/AnatomySection'));
import ServicesBento from './immersive/ServicesBento';
import DoctorsPreview from './immersive/DoctorsPreview';
import ContactStrip from './immersive/ContactStrip';

interface Props {
  setActiveTab: (tab: string) => void;
  onBookDoctor: (doctorId: string) => void;
}

export default function ImmersiveHome({ setActiveTab, onBookDoctor }: Props) {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <>
      <Hero onExplore={() => scrollTo('mazingira')} onBook={() => setActiveTab('miadi')} />
      <EnvironmentSection />
      <Suspense fallback={<div className="h-[60vh] bg-navy" aria-hidden="true" />}>
        <TechSection />
        <AnatomySection onBook={() => setActiveTab('miadi')} />
      </Suspense>
      <ServicesBento go={setActiveTab} />
      <DoctorsPreview onBookDoctor={onBookDoctor} onAll={() => setActiveTab('madaktari')} />
      <ContactStrip onContact={() => setActiveTab('wasiliana')} />
    </>
  );
}
