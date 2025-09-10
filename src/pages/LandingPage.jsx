import Hero from "../components/Hero";
import Community from "../components/Community";
import Specialties from "../components/Specialties";
import PromoBanner from "../components/PromoBanner";
import Footer from "../components/Footer";
import Features from "../components/Features";
import Dashboards from "../components/Dashboards";

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <Features/>
      <Community />
      <Dashboards/>
      <Specialties />
      <PromoBanner />
      <Footer />
    </div>
  );
}
