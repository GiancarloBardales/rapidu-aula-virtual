import "./globals.css";

export const metadata = {
  title: "Rapidu • Aula Virtual",
  description: "Aula Virtual de ofimática (contenido propio)."
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
