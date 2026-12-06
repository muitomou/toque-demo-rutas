import './globals.css';
import type { ReactNode } from 'react';
import { Logo } from '@/components/shell/Logo';
import { Sidebar } from '@/components/shell/Sidebar';

export const metadata = { title: 'Plataforma Rutas · Rutas SpA' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL">
      <body>
        <header className="top">
          <span className="brand"><Logo /> <b>Rutas</b> SpA</span>
          <span className="user"><span className="avatar" aria-hidden>C</span> Camila · Operaciones</span>
        </header>
        <div className="shell">
          <Sidebar />
          <div className="content">
            <p className="crumbs">Operaciones <span aria-hidden>/</span> Despachos</p>
            {children}
            <footer className="foot">Rutas SpA · Plataforma Rutas · Santiago, Chile</footer>
          </div>
        </div>
        {/* Overlay de Toque: solo en la copia de prueba (CONTRACTS §10); en producción la variable no existe. */}
        {process.env.NEXT_PUBLIC_TOQUE_OVERLAY === '1' && <script src={process.env.NEXT_PUBLIC_TOQUE_OVERLAY_SRC || 'http://localhost:3000/toque-overlay.js'} defer />}
      </body>
    </html>
  );
}
