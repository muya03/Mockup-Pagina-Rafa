import { useState } from 'react'
import { useWindowWidth } from '../hooks/useWindowWidth'

const TABS = [
  {
    id: 'sanitat', label: 'Sanitat',
    title: 'Sanitat Pública Integral',
    body: "Nou mapa sanitari a 10-15 anys per a Castelló. Ampliació dels centres d'atenció primària als barris perifèrics (Censal, Tombatossals, El Grau). Reducció de llistes d'espera mitjançant coordinació amb l'Hospital Provincial i la xarxa de metges de família.",
    source: 'Esmena núm. 143 al pressupost autonòmic 2025 — PSPV-PSOE Castelló',
  },
  {
    id: 'infraestructures', label: 'Infraestructures',
    title: 'Infraestructures i Territori',
    body: "Reforma integral del Caminàs amb cronograma públic i auditable. Bulevar de la Plana com a eix de cohesió nord-sud. Actuació a la llera del Riu Sec: zona verda i contenció de riscos d'inundació per a les zones afectades.",
    source: 'Informe tècnic PGOU Castelló — Gestió urbanística 2019-2024',
  },
  {
    id: 'habitatge', label: 'Habitatge',
    title: 'Habitatge i Urbanisme',
    body: "Pla de rehabilitació d'edificis dels anys 70-80 (zones Herrero, Sant Joan) amb fons europeus Next Generation. Ampliació del parc públic de lloguer social amb 300 nous habitatges. Climatització d'habitatges vulnerables barri a barri.",
    source: 'Convocatòria PERTE Rehabilitació — BOE 15 febrer 2024',
  },
  {
    id: 'neteja', label: 'Neteja',
    title: 'Micro-Gestió Veïnal',
    body: 'Digitalització de rutes de recollida selectiva per optimitzar recursos. Campanyes mensuals de neteja de solars i zones degradades. App municipal de queixes veïnals amb resposta garantida en 72h. Comissions de barri amb rendició de comptes mensual.',
    source: 'Proposta plenari municipal Castelló — sessió 12 novembre 2024',
  },
]

const BIO_ITEMS = [
  { num: '01', label: 'Matemàtic i docent', detail: "Professor de Matemàtiques amb vocació de servei públic i pensament analític. Rigor i transparència com a base per a la presa de decisions." },
  { num: '02', label: 'Gestor del PGOU', detail: "Ha participat directament en l'execució del Pla General d'Ordenació Urbana de Castelló. Coneix els mecanismes reals i els seus obstacles." },
  { num: '03', label: 'Lideratge a PortCastelló', detail: "Experiència en gestió econòmica i sostenible en l'autoritat portuària, impulsant projectes d'infraestructura i medi ambient." },
]

export default function BioProposals() {
  const [activeTab, setActiveTab] = useState('sanitat')
  const width = useWindowWidth()
  const isDesktop = width >= 1024
  const active = TABS.find(t => t.id === activeTab)!

  return (
    <section id="rafa" style={{ backgroundColor: '#FAFAFA', borderBottom: '1.5px solid #1D1D1B' }}>

      {/* Section label bar */}
      <div style={{ borderBottom: '1.5px solid #1D1D1B' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: isDesktop ? '0 64px' : '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: isDesktop ? '28px 0' : '20px 0' }}>
            <div style={{ width: 3, height: 28, backgroundColor: '#D12339', flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 10, letterSpacing: '0.12em', color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 4 }}>Qui és Rafa</div>
              <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: isDesktop ? 32 : 20, letterSpacing: '-0.03em', color: '#1D1D1B', margin: 0, textTransform: 'uppercase' }}>
                Rafa Simó — Perfil i Propostes
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {isDesktop ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderRight: 'none' }}>

            {/* Left — Bio */}
            <div style={{ borderRight: '1.5px solid #1D1D1B' }}>
              {/* Portrait */}
              <div style={{ position: 'relative', height: 420, overflow: 'hidden', borderBottom: '1.5px solid #1D1D1B' }}>
                <img
                  src="https://images.unsplash.com/photo-1724439807604-f1fd81aad337?w=800&h=840&fit=crop&auto=format&crop=center"
                  alt="Rafa Simó al carrer de Castelló"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(20%)' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(29,29,27,0.88) 0%, rgba(29,29,27,0.1) 60%, transparent 100%)' }} />
                {/* Name overlay */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px 40px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 28, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 6 }}>
                    Rafa Simó
                  </div>
                  <div style={{ fontFamily: 'Inter', fontSize: 12, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Matemàtic · Docent · Gestor Urbà
                  </div>
                </div>
                {/* Cardinal accent */}
                <div style={{ position: 'absolute', top: 0, right: 0, width: 4, height: '100%', backgroundColor: '#D12339' }} />
              </div>

              {/* Bio items */}
              {BIO_ITEMS.map((item, i) => (
                <div key={item.num} style={{
                  display: 'flex', gap: 0, alignItems: 'stretch',
                  borderBottom: i < BIO_ITEMS.length - 1 ? '1px solid #E5E7EB' : 'none',
                }}>
                  <div style={{
                    width: 64, flexShrink: 0, display: 'flex', alignItems: 'flex-start',
                    justifyContent: 'center', paddingTop: 24,
                    borderRight: '1px solid #E5E7EB',
                    fontFamily: 'Montserrat', fontWeight: 900, fontSize: 11,
                    color: '#D12339', letterSpacing: '0.04em',
                  }}>
                    {item.num}
                  </div>
                  <div style={{ flex: 1, padding: '20px 28px' }}>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 13, color: '#1D1D1B', marginBottom: 6, letterSpacing: '0.01em', textTransform: 'uppercase' }}>{item.label}</div>
                    <div style={{ fontFamily: 'Inter', fontSize: 13, color: '#6B7280', lineHeight: 1.65 }}>{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right — Proposals */}
            <div>
              {/* Tabs */}
              <div style={{ display: 'flex', borderBottom: '1.5px solid #1D1D1B' }}>
                {TABS.map(tab => (
                  <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: 1, padding: '16px 8px',
                      border: 'none', borderRight: tab.id !== 'neteja' ? '1px solid #E5E7EB' : 'none',
                      backgroundColor: activeTab === tab.id ? '#1D1D1B' : 'transparent',
                      color: activeTab === tab.id ? '#fff' : '#6B7280',
                      fontFamily: 'Inter', fontWeight: 600, fontSize: 12, cursor: 'pointer',
                      letterSpacing: '0.04em',
                      transition: 'all 0.15s',
                      borderBottom: activeTab === tab.id ? '2px solid #D12339' : '2px solid transparent',
                    }}>
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div style={{ padding: '36px 40px', borderBottom: '1.5px solid #1D1D1B' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{ width: 3, height: 32, backgroundColor: '#D12339', flexShrink: 0 }} />
                  <h3 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 20, letterSpacing: '-0.02em', color: '#1D1D1B', margin: 0, textTransform: 'uppercase' }}>
                    {active.title}
                  </h3>
                </div>
                <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#374151', lineHeight: 1.8, margin: '0 0 24px' }}>
                  {active.body}
                </p>
                <a href="#"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'Inter', fontSize: 11, color: '#6B7280', textDecoration: 'none', border: '1px solid #E5E7EB', padding: '7px 12px', letterSpacing: '0.02em', transition: 'border-color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#1D1D1B')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = '#E5E7EB')}
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><polyline points="15 3 21 3 21 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><line x1="10" y1="14" x2="21" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  {active.source}
                </a>
              </div>

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderBottom: '1.5px solid #1D1D1B' }}>
                {[
                  { num: '4', label: 'Eixos tractors', color: '#D12339' },
                  { num: '29', label: 'Barris coberts', color: '#3A7D44' },
                  { num: '100%', label: 'Propostes doc.', color: '#1D1D1B' },
                ].map((s, i) => (
                  <div key={s.label}
                    style={{
                      padding: '24px 28px',
                      borderRight: i < 2 ? '1px solid #E5E7EB' : 'none',
                      borderTop: `3px solid ${s.color}`,
                    }}>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 32, color: s.color, lineHeight: 1, letterSpacing: '-0.04em', marginBottom: 6 }}>{s.num}</div>
                    <div style={{ fontFamily: 'Inter', fontSize: 11, color: '#9CA3AF', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Dark CTA */}
              <div style={{ backgroundColor: '#1D1D1B', padding: '36px 40px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 4, backgroundColor: '#D12339' }} />
                <div style={{ fontFamily: 'Inter', fontSize: 10, letterSpacing: '0.12em', color: '#6B7280', textTransform: 'uppercase', marginBottom: 12 }}>Participació</div>
                <h3 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 24, letterSpacing: '-0.02em', color: '#fff', margin: '0 0 8px', textTransform: 'uppercase', lineHeight: 1.1 }}>
                  Suma't a l'Equip.<br />
                  <span style={{ color: '#D12339' }}>Castelló ens necessita.</span>
                </h3>
                <p style={{ fontFamily: 'Inter', fontSize: 13, color: '#6B7280', margin: '0 0 20px', lineHeight: 1.6 }}>
                  Voluntariat, difusió o propostes.
                </p>
                <button type="button"
                  style={{
                    padding: '13px 28px', backgroundColor: '#D12339', color: '#fff',
                    border: 'none', cursor: 'pointer',
                    fontFamily: 'Montserrat', fontWeight: 800, fontSize: 12,
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    boxShadow: '3px 3px 0 #8B1520', transition: 'background-color 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#B01E2F')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#D12339')}
                >
                  Quiero participar →
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Mobile */
          <div>
            {/* Portrait */}
            <div style={{ position: 'relative', height: 280, overflow: 'hidden', borderBottom: '1.5px solid #1D1D1B' }}>
              <img src="https://images.unsplash.com/photo-1724439807604-f1fd81aad337?w=600&h=560&fit=crop&auto=format&crop=center"
                alt="Rafa Simó" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(15%)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(29,29,27,0.9) 0%, transparent 60%)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 22, color: '#fff', letterSpacing: '-0.02em', marginBottom: 4 }}>Rafa Simó</div>
                <div style={{ fontFamily: 'Inter', fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Matemàtic · Docent · Gestor Urbà</div>
              </div>
              <div style={{ position: 'absolute', top: 0, right: 0, width: 4, height: '100%', backgroundColor: '#D12339' }} />
            </div>

            {/* Bio items */}
            {BIO_ITEMS.map((item, i) => (
              <div key={item.num} style={{ display: 'flex', gap: 0, borderBottom: '1px solid #E5E7EB' }}>
                <div style={{ width: 48, flexShrink: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 18, borderRight: '1px solid #E5E7EB', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 10, color: '#D12339', letterSpacing: '0.04em' }}>
                  {item.num}
                </div>
                <div style={{ flex: 1, padding: '16px 20px' }}>
                  <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 12, color: '#1D1D1B', marginBottom: 4, letterSpacing: '0.02em', textTransform: 'uppercase' }}>{item.label}</div>
                  <div style={{ fontFamily: 'Inter', fontSize: 13, color: '#6B7280', lineHeight: 1.65 }}>{item.detail}</div>
                </div>
              </div>
            ))}

            {/* Proposals */}
            <div style={{ borderTop: '1.5px solid #1D1D1B' }}>
              <div style={{ padding: '20px 24px 12px', borderBottom: '1px solid #E5E7EB' }}>
                <div style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 10, letterSpacing: '0.12em', color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 4 }}>Propostes globals</div>
                <h3 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 18, letterSpacing: '-0.02em', color: '#1D1D1B', margin: 0, textTransform: 'uppercase' }}>El programa de Rafa</h3>
              </div>

              {/* Mobile horizontal tabs */}
              <div style={{ display: 'flex', borderBottom: '1.5px solid #1D1D1B', overflowX: 'auto' }}>
                {TABS.map(tab => (
                  <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: '1 0 auto', padding: '12px 16px', border: 'none', borderRight: '1px solid #E5E7EB',
                      backgroundColor: activeTab === tab.id ? '#1D1D1B' : 'transparent',
                      color: activeTab === tab.id ? '#fff' : '#6B7280',
                      fontFamily: 'Inter', fontWeight: 600, fontSize: 11, cursor: 'pointer',
                      borderBottom: activeTab === tab.id ? '2px solid #D12339' : '2px solid transparent',
                    }}>
                    {tab.label}
                  </button>
                ))}
              </div>

              <div style={{ padding: '24px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 3, height: 24, backgroundColor: '#D12339', flexShrink: 0 }} />
                  <h4 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 16, letterSpacing: '-0.01em', color: '#1D1D1B', margin: 0, textTransform: 'uppercase' }}>{active.title}</h4>
                </div>
                <p style={{ fontFamily: 'Inter', fontSize: 13, color: '#374151', lineHeight: 1.75, margin: '0 0 16px' }}>{active.body}</p>
                <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'Inter', fontSize: 10, color: '#6B7280', textDecoration: 'none', border: '1px solid #E5E7EB', padding: '6px 10px', letterSpacing: '0.02em' }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><polyline points="15 3 21 3 21 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><line x1="10" y1="14" x2="21" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  {active.source}
                </a>
              </div>

              {/* Dark CTA mobile */}
              <div style={{ backgroundColor: '#1D1D1B', padding: '28px 24px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 4, backgroundColor: '#D12339' }} />
                <h3 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 20, letterSpacing: '-0.02em', color: '#fff', margin: '0 0 8px', textTransform: 'uppercase', lineHeight: 1.1 }}>
                  Suma't.<br /><span style={{ color: '#D12339' }}>Castelló ens necessita.</span>
                </h3>
                <p style={{ fontFamily: 'Inter', fontSize: 13, color: '#6B7280', margin: '0 0 18px', lineHeight: 1.6 }}>
                  Voluntariat, difusió o propostes.
                </p>
                <button type="button" style={{ padding: '13px 24px', backgroundColor: '#D12339', color: '#fff', border: 'none', cursor: 'pointer', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', boxShadow: '3px 3px 0 #8B1520' }}>
                  Quiero participar →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
