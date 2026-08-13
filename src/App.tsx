import { useRouter } from '@/hooks/useRouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import SimulationPage from '@/pages/SimulationPage';
import AboutPage from '@/pages/AboutPage';

function App() {
  const { route, navigate } = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-ink-50 dark:bg-ink-950 text-ink-900 dark:text-ink-50 transition-colors duration-300">
      <Navbar current={route} onNavigate={navigate} />
      <main className="flex-1">
        {route === 'home' && <HomePage onNavigate={navigate} />}
        {route === 'simulation' && <SimulationPage onNavigate={navigate} />}
        {route === 'about' && <AboutPage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
