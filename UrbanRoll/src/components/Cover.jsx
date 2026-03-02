import logo from '../assets/logo.svg'

const LogoMark = ({ size = 64 }) => (
  <img src={logo} alt="Logo" style={{ width: size, height: size, objectFit: 'contain' }} />
)

const meta = [
  { label: 'Versión',     value: '1.0.0' },
  { label: 'Actualizado', value: 'Enero 2025' },
  { label: 'Autor',       value: 'UrbanRoll Studio' },
  { label: 'Secciones',   value: '10' },
]

export default function Cover() {
  return (
    <section
      id="cover"
      style={{
        minHeight: '100vh',
        background: 'var(--navy)',
        display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 60% at 75% 30%, rgba(112,203,194,0.18) 0%, transparent 60%)',
      }} />

      {/* Background logo */}
      <div style={{
        position: 'absolute', right: '-120px', top: '50%',
        transform: 'translateY(-50%)',
        width: 'clamp(300px, 40vw, 600px)',
        height: 'clamp(300px, 40vw, 600px)',
        opacity: 0.08,
        pointerEvents: 'none',
      }}>
        <LogoMark size={600} />
      </div>

      <div className="container position-relative">
        <div className="row align-items-center">
          <div className="col-12 col-lg-8">

            {/* Tag */}
            <div className="d-flex align-items-center gap-2 mb-4">
              <div style={{ width: 32, height: 1, background: 'var(--blue-lt)' }} />
              <span style={{
                fontFamily: 'DM Mono, monospace', fontSize: '0.68rem',
                letterSpacing: '0.2em', color: 'var(--blue-lt)',
              }}>
                Manual de Identidad de Marca — 2025
              </span>
            </div>

            {/* Title */}
            <h1 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(4rem, 10vw, 8rem)',
              fontWeight: 700, color: '#fff',
              lineHeight: 0.9, letterSpacing: '-0.01em',
              marginBottom: '8px',
            }}>UrbanRoll</h1>

            <p style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.2rem, 3vw, 2rem)',
              fontWeight: 300, fontStyle: 'italic',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: '0.04em', marginBottom: '56px',
            }}>Digital Studio</p>

            {/* Meta */}
            <div
              className="d-flex flex-wrap gap-4 pt-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
            >
              {meta.map(m => (
                <div key={m.label}>
                  <div style={{
                    fontFamily: 'DM Mono, monospace', fontSize: '0.6rem',
                    letterSpacing: '0.15em', color: 'rgba(255,255,255,0.25)',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>{m.label}</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'rgba(255,255,255,0.7)' }}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Logo float */}
          <div className="col-12 col-lg-4 d-none d-lg-flex justify-content-center">
            <div style={{ opacity: 0.12 }}>
              <LogoMark size={280} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}