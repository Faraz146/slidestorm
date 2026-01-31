import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { EventDetails } from '@/sections/EventDetails';
import { Categories } from '@/sections/Categories';
import { Evaluation } from '@/sections/Evaluation';
import { Prizes } from '@/sections/Prizes';
import { Registration } from '@/sections/Registration';
import { Coordinators } from '@/sections/Coordinators';
import { Gallery } from '@/sections/Gallery';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <main className="relative overflow-hidden">
      <Hero />
      <About />
      <EventDetails />
      <Categories />
      <Evaluation />
      <Prizes />
      <Registration />
      <Gallery />
      <Coordinators />
      <Footer />
    </main>
  );
}

export default App;
