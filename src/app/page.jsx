import React from "react";
import Hero from "@/components/landing/hero";
import Feature from "@/components/landing/feature";
import DetailFeature from "@/components/landing/detail-features";
import CallToAction from "@/components/landing/cta";
import { Interface } from "@/components/landing/interface";

export default function Home() {
  return (
    <>
      <Hero />
      <Feature />
      <Interface/>
      <DetailFeature />
      <CallToAction/>
    </>
  );
}
