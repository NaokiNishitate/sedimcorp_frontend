import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Services />
      <Process />
      <WhyChooseUs />
      <ContactCTA />
      <Footer />
    </div>
  );
}

export default App;
