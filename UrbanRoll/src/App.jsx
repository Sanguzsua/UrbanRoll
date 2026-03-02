import Navbar from './components/Concepto.jsx'
import Cover from './components/Cover.jsx'
import LaMarca from './components/LaMarca.jsx'
import Concepto from './components/Concepto.jsx'
import Planimetria from './components/Planimetria.jsx'
import GamaCromatica from './components/GamaCromatica.jsx'
import Tipografia from './components/Tipografia.jsx'
import VersionesLogo from './components/VersionesLogo.jsx'
import Paletas from './components/Paletas.jsx'
import UsosIncorrectos from './components/UsosIncorrectos.jsx'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Cover />
        <LaMarca />
        <Concepto />
        <Planimetria />
        <GamaCromatica />
        <Tipografia />
        <VersionesLogo />
        <Paletas />
        <UsosIncorrectos />
      </main>
    </div>
  )
}

export default App