// Home.jsx page
import { Navbar, Hero, Information, About, Footer, Section1, Section2 } from "./index"
import ChatWidget from './AI/ChatWidget';

const Home = () => {

  return (
    <div className="max-w-screen-2xl m-auto">
      <Navbar />
      <Hero />
      <Information />
      <About />
      <Section1 />
      <Section2 />
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Home;
