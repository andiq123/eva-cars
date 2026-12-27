import './theme.css';
export const metadata = {
  title: 'EvaCars Moldova · Atelier auto',
  description: 'Configurează covorașele EVA pentru interiorul mașinii tale.',
  robots: { index: false, follow: false },
};
export default function Layout({ children }) {
  return (
    <html lang="ro">
      <head>
        <link rel="preload" as="image" href="/hero.jpg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
