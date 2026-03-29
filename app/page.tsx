import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Menu from '@/components/Menu';
import Pricing from '@/components/Pricing';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <Testimonials />
        <Menu />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
