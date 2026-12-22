"use client"

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import About from "@/components/About";
import TechMarquee from "@/components/TechMarquee";
import Process from "@/components/Process";
import Testimonials from "../components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { ContactModal } from "@/components/ContactModal";
import { Pricing } from "@/components/Pricing";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <main>
      {/*Navbar tag */}
      <Navbar onContactClick={() => setIsContactOpen(true)} />
      <Hero />
      <FeaturedWork />
      <TechMarquee />
      <About />
      <Services />      
      <Process />
      <Testimonials />
      <Pricing />
      <FAQ />
      {/* <CTA onContactClick={() => setIsContactOpen(true)} /> */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      <Footer />


    </main>
  );
}
