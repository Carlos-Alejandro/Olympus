import { Header } from '../components/layout/Header.tsx'
import { Container } from '../components/ui/Container.tsx'
import { site } from '../data/site.ts'

/** Composición principal de la landing. Las secciones se montan dentro de <main>. */
export function App() {
  return (
    <>
      <Header />
      <main>
        <Container>
          <h1 className="text-display">{site.name}</h1>
        </Container>
      </main>
    </>
  )
}
