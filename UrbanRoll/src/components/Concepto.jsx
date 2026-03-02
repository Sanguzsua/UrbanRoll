import logo from '../assets/logo.svg'

const LogoMark = ({ size = 120 }) => (
  <img src={logo} alt="Logo" style={{ width: size, height: size, objectFit: 'contain' }} />
)

const items = [
  {
    title: 'Seleccionamos el logo principal porque cuenta con las siguientes características:',
    characteristics: [
      'Ilustración (símbolo)',
      'Logotipo',
      'Composición dinámica',
      'Transmite la esencia de una auténtica marca de skate',
    ],
  },
]

export default function Concepto() {
  return (
    <section id="s02" className="brand-section">
      <div className="container">

        <div className="row mb-5">
          <div className="col-12">
            <span className="sec-num">02 — Concepto y Simbología</span>
            <h2 className="sec-title">Por qué este <em>logotipo</em></h2>
             </div>
        </div>

        <div className="row g-5 align-items-center">

          {/* Logo grande */}
          <div className="col-12 col-md-5 d-flex justify-content-center">
            <div
              className="d-flex align-items-center justify-content-center"
              style={{
                background: 'var(--navy)', borderRadius: 20,
                padding: '64px', width: '100%',
                background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(112,203,194,0.15) 0%, transparent 70%), var(--navy)',
              }}
            >
              <LogoMark size={160} />
            </div>
          </div>

          {/* Items */}
          <div className="col-12 col-md-7">
            {items.map((item, i) => (
              <div key={i}>
                <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 12, color: 'var(--navy)' }}>
                  {item.title}
                </div>
                <ul style={{ marginLeft: 0, paddingLeft: 20, color: 'var(--text)', lineHeight: 1.8 }}>
                  {item.characteristics.map((char, j) => (
                    <li key={j} style={{ fontSize: '0.95rem', marginBottom: 8 }}>{char}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}