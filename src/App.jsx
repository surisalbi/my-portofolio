import Hero from "./components/Hero";
import Kontak from "./components/Kontak";
import Proyek from "./components/Proyek";
import Tentang from "./components/Tentang";

export default function App() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Tentang */}
      <Tentang />

      {/* Proyek */}
      <Proyek />

      {/* Kontak */}
      <Kontak />
    </>
  );
}
