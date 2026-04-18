import React from "react";
import HeroSection from "../Components/HeroSection";
import StatsSection from "../Components/StatsSection";
import ServicesSection from "../Components/ServicesSection";
import Layout from "../Components/Layout";


const LandingPage = () => {
  return (
    <Layout>
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
    </>
    </Layout>
  );
};

export default LandingPage;