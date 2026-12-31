import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import WhyWorkWithMe from "../components/home/WhyWorkWithMe";
import Projects from "../components/home/Projects";
import CaseStudies from "../components/home/CaseStudies";
import Process from "../components/home/Process";
import About from "../components/home/About";
import Tools from "../components/home/Tools";
import Testimonials from "../components/home/Testimonials";
import Contact from "../components/home/Contact";
import { homeMeta } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";

export default function HomePage() {
  usePageMeta({
    title: homeMeta.title,
    description: homeMeta.description,
    path: "/",
    robots: "index, follow",
  });

  return (
    <>
      <Hero />
      <Services />
      <WhyWorkWithMe />
      <Projects />
      <CaseStudies />
      <Process />
      <About />
      <Tools />
      <Testimonials />
      <Contact />
    </>
  );
}
