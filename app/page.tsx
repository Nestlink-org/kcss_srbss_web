import AboutPartnersNews from "@/components/home/AboutPartnersNews";
import Hero from "@/components/home/Hero";
import AnimatedStats from "@/components/home/Stats";
import Image from "next/image";

export default function Home() {
  return (
    <div >
      <Hero />
      <AboutPartnersNews />
      <AnimatedStats/>
    </div>
  );
}
