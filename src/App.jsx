import DemoBanner from './components/DemoBanner.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Strip from './components/Strip.jsx';
import Historia from './components/Historia.jsx';
import Favoritos from './components/Favoritos.jsx';
import Carta from './components/Carta.jsx';
import Ambiente from './components/Ambiente.jsx';
import Reservas from './components/Reservas.jsx';
import Conocenos from './components/Conocenos.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <DemoBanner />
      <Header />
      <main id="inicio">
        <Hero />
        <Strip />
        <Historia />
        <Favoritos />
        <Carta />
        <Ambiente />
        <Reservas />
        <Conocenos />
      </main>
      <Footer />
    </>
  );
}
