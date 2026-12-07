import { Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ComparadorPage } from './pages/ComparadorPage';
import { HistoricoPage } from './pages/HistoricoPage';
import { SobrePage } from './pages/SobrePage';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 pb-16">
        <Routes>
          <Route path="/" element={<ComparadorPage />} />
          <Route path="/historico" element={<HistoricoPage />} />
          <Route path="/sobre" element={<SobrePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200/80 bg-white px-4 py-4 text-center text-xs text-slate-500">
        <p>Mesma Prateleira • IC18SW — UTFPR Câmpus Dois Vizinhos</p>
        <p className="mt-1">
          Feito por{' '}
          <strong className="font-semibold text-slate-700">Carlos Kvasir</strong> •{' '}
          <a
            href="https://www.linkedin.com/in/carloskvasir"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 underline decoration-emerald-300 underline-offset-2 transition-colors hover:text-emerald-800"
          >
            LinkedIn
          </a>{' '}
          •{' '}
          <a
            href="https://github.com/carloskvasir"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 underline decoration-emerald-300 underline-offset-2 transition-colors hover:text-emerald-800"
          >
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
