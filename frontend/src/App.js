import './App.css';
import { SzavakProvider } from './context/SzavakContext';
import Layout from './pages/Layout'
import FoPages from './pages/FoPages'

function App() {
  return (
    <SzavakProvider>
      <Layout>
        <FoPages />
      </Layout>
    </SzavakProvider>
  );
}

export default App;
