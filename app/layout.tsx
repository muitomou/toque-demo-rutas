import './globals.css';
import type { ReactNode } from 'react';

export const metadata = { title: 'Plataforma Rutas · Rutas SpA' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL">
      <body>
        <header className="top"><b>Rutas</b> SpA · Plataforma Rutas</header>
        {children}
        {/* Overlay de Toque: solo en la copia de prueba (CONTRACTS §10); en producción la variable no existe. */}
        {process.env.NEXT_PUBLIC_TOQUE_OVERLAY === '1' && <script src={process.env.NEXT_PUBLIC_TOQUE_OVERLAY_SRC || 'http://localhost:3000/toque-overlay.js'} defer />}
      </body>
    </html>
  );
}
