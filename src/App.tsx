import { Button } from './components/ui/Button';
import { useDarkMode } from './hooks/useDarkMode';

function App() {
  const { isDark, setIsDark } = useDarkMode();

  return (
    // 'bg-background' and 'text-foreground' come from your CSS variables!
    <div className="min-h-screen bg-background text-foreground p-10 transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-6">Theme System ⚡</h1>

      <div >
        <Button onClick={() => setIsDark(!isDark)}>
          Switch to {isDark ? 'Light' : 'Dark'} Mode
        </Button>

      </div>

      <div>
        <Button intent="primary" >
          Delete
        </Button>
      </div>


      <div>
        <Button intent="danger" size={'lg'} className='md:p-8' onClick={() => console.log("hello")} disabled>
          Chameleon Button
        </Button>
      </div>
    </div >
  );
}

export default App
