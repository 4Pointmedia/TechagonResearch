import Footer from "../components/Footer";
import Navbar from "../components/header/Navbar";
import Hero from "../components/Hero";
import LetsWorkTogether from "../components/LetsWorkTogether";
import ProjectShowcase from "../components/ProjectShowcase";
import TechStack from "../components/TechStack";
import TurnIdeaIntoReality from "../components/TurnIdeaIntoReality";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <TurnIdeaIntoReality />
      <ProjectShowcase />
      <TechStack />
      <LetsWorkTogether />
      <Footer />
    </div>
  );
};

export default Home;
