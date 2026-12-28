import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Skills from "../components/home/Skills";
import Experience from "../components/home/Experience";
import Projects from "../components/home/Projects";
import EducationCertifications from "../components/home/EducationCertifications";
import CareerGoals from "../components/home/CareerGoals";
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
      <About />
      <Skills />
      <Experience />
      <Projects />
      <EducationCertifications />
      <CareerGoals />
      <Contact />
    </>
  );
}
