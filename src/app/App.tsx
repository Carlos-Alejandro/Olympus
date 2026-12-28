import { Header } from '../components/layout/Header.tsx'
import { Hero } from '../sections/hero/Hero.tsx'

/** Composición principal de la landing. Las secciones se montan dentro de <main>. */
export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
      </main>
    </>
  )
}
