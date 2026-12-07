import { Navbar } from './components/Navbar';
import { ComparadorPage } from './pages/ComparadorPage';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-6 pb-16">
        <ComparadorPage />
      </main>
    </div>
  );
}
