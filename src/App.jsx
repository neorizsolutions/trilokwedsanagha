import { useState, useEffect } from 'react';
import { AudioProvider } from './context/AudioContext';
import { weddingData } from './data/weddingData';
import { themes } from './themes/themes';
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';

function AppContent({ isOpened }) {
  useEffect(() => {
    // Inject dynamic theme variables based on weddingData
    const selectedTheme = themes[weddingData.theme] || themes.royal;
    Object.keys(selectedTheme).forEach(key => {
      document.documentElement.style.setProperty(key, selectedTheme[key]);
    });
  }, []);

  if (!isOpened) return null;

  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      <main className="grow">
        <Home />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <AudioProvider>
      <IntroScreen isOpened={isOpened} setIsOpened={setIsOpened} />
      <AppContent isOpened={isOpened} />
    </AudioProvider>
  );
}

export default App;
