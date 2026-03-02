import logo from '../assets/logo.svg'
import secundario from '../assets/secundario.svg'
import simbolo from '../assets/simbolo.svg'

const LogoMark = ({ size = 44, bgOverride }) => (
  <img src={logo} alt="Logo" style={{ width: size, height: size, objectFit: 'contain' }} />
)

const versions = [
  {
    name: 'Principal — Oscuro',
    use: 'Uso por defecto',
    bg: '#0D1B2A',
    preview: ({ size }) => (
      <div className="d-flex align-items-center gap-2">
        <LogoMark size={size} />
      </div>
    ),
  },
  {
    name: 'Principal — Claro',
    use: 'Fondos blancos',
    bg: '#FFFFFF',
    preview: ({ size }) => (
      <div className="d-flex align-items-center gap-2">
        <LogoMark size={size} bgOverride="#0D1B2A" />
      </div>
    ),
  },
  {
    name: 'Variante Azul',
    use: 'Solo fondo azul de marca',
    bg: '#2563EB',
    preview: ({ size }) => (
      <div className="d-flex align-items-center gap-2">
        <img src={secundario} alt="Secundario" style={{ width: size, height: size, objectFit: 'contain' }} />
      </div>
    ),
  },
  {
    name: 'Wordmark',
    use: 'Headers y firmas',
    bg: '#162236',
    preview: () => (
      <div className="text-center">
      </div>
    ),
  },
  {
    name: 'Ícono — Escalas',
    use: 'Avatar, favicon, app',
    bg: '#0D1B2A',
    preview: () => (
      <div className="d-flex align-items-flex-end gap-3" style={{ alignItems: 'flex-end' }}>
        <LogoMark size={56} />
        <LogoMark size={40} />
        <LogoMark size={28} />
      </div>
    ),
  },
  {
    name: 'Monocromático',
    use: 'Impresión en grises',
    bg: '#E5E7EB',
    preview: ({ size }) => (
      <div className="d-flex align-items-center gap-2">
        <img src={simbolo} alt="Símbolo" style={{ width: size, height: size, objectFit: 'contain' }} />
      </div>
    ),
  },
]

export default function VersionesLogo() {
  return (
    <section id="s07" className="brand-section">
      <div className="container">

        <div className="row mb-5">
          <div className="col-12">
            <span className="sec-num">07 — Versiones de Logo</span>
            <h2 className="sec-title">Variantes <em>aprobadas</em></h2>
            <p className="sec-desc">Estas son las únicas versiones autorizadas. Úsalas según el contexto de aplicación.</p>
          </div>
        </div>

        {/* 3 columnas Bootstrap */}
        <div className="row g-3">
          {versions.map((v, i) => {
            const Preview = v.preview
            return (
              <div key={i} className="col-12 col-sm-6 col-lg-4">
                <div className="brand-card h-100">
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{ height: 160, background: v.bg, padding: 28 }}
                  >
                    <Preview size={44} />
                  </div>
                  <div className="d-flex align-items-center justify-content-between p-3" style={{ borderTop: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 2 }}>{v.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{v.use}</div>
                    </div>
                    <a className="btn-brand" href="#" onClick={e => e.preventDefault()}>SVG</a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}