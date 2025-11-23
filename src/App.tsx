import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { LanguageSwitcher } from "./components/LanguageSwitcher";

export default function App() {
  return (
    <div className="min-h-screen bg-[#faf7f2] relative flex flex-col">
      <Header />
      <LanguageSwitcher />
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <Contact />

      {/* Footer */}
      <footer className="text-center text-xs text-black opacity-80 py-6">
       © 1Centipede {new Date().getFullYear()}
      </footer>
    </div>
  );
}
