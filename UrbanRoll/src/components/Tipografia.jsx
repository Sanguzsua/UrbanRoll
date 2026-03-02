export default function Tipografia() {
  return (
    <section id="s05" className="brand-section">
      <div className="container">

        <div className="row mb-5">
          <div className="col-12">
            <span className="sec-num">05 — Tipografía</span>
            <h2 className="sec-title">Tipografía</h2>
            <p className="sec-desc">Detalle de la tipografía principal de la marca: <strong>Owned</strong>.</p>
          </div>
        </div>

        <div className="brand-card" style={{ borderRadius: 14, padding: 20 }}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 320px' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>Nombre:</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 700 }}>Owned</div>
              <div style={{ fontSize: '0.92rem', color: 'var(--muted)', marginTop: 8 }}>Uso:</div>
              <ul style={{ marginTop: 6, marginBottom: 8, color: 'var(--text)', lineHeight: 1.6 }}>
                <li>Logotipo</li>
                <li>Campañas gráficas</li>
                <li>Frases cortas de impacto</li>
                <li>Aplicaciones street</li>
              </ul>
            </div>
            <div style={{ flex: '1 1 320px' }}>
              <div style={{ fontSize: '0.92rem', color: 'var(--muted)' }}>Características:</div>
              <ul style={{ marginTop: 6, marginBottom: 8, color: 'var(--text)', lineHeight: 1.6 }}>
                <li>Estilo graffiti/brush</li>
                <li>Trazados dinámicos</li>
                <li>Movimiento irregular</li>
                <li>Alta expresividad</li>
              </ul>
            </div>
            <div style={{ flex: '1 1 100%' }}>
              <div style={{ fontSize: '0.92rem', color: 'var(--muted)' }}>Justificación:</div>
              <div style={{ marginTop: 6, color: 'var(--text)', lineHeight: 1.6 }}>
                La tipografía Owned fue seleccionada desde la página ffonts.net; se usa como elemento principal del logotipo por su estética urbana inspirada en el graffiti y la cultura skate. Sus formas dinámicas transmiten energía, rebeldía y movimiento, pilares fundamentales de la identidad UrbanRoll.
              </div>
              <div style={{ marginTop: 10, fontSize: '0.92rem', color: 'var(--muted)' }}>Restricciones:</div>
              <ul style={{ marginTop: 6, color: 'var(--text)', lineHeight: 1.6 }}>
                <li>No combinar Owned con otras tipografías decorativas</li>
                <li>No deformar la tipografía</li>
                <li>No aplicar sombras excesivas</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}