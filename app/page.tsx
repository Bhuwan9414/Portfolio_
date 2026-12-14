import Header from "./components/Header";
import Banner from "./components/Banner";
import Experience from "./components/Experience";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import ScrollMotion from "./components/ScrollMotion";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Banner />
        <Projects />
        <Experience />
        <About />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
