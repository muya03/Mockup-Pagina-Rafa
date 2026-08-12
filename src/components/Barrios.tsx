import { useState } from 'react'
import { useWindowWidth } from '../hooks/useWindowWidth'

const BARRIO_DATA = [
  {
    id: 'raval', name: 'Raval Universitari', tag: 'SANITAT', color: '#D12339',
    headline: "El Consell ha rebutjat l'esmena per al nou centre de salut",
    detail: 'El barri segueix creixent sense un mapa sanitari adequat. Rafa proposa un nou mapa sanitari a 10-15 anys per garantir cobertura real.',
    cta: 'Reclamar amb nosaltres',
    img: 'https://images.unsplash.com/photo-1602523234691-0a49413c9c1c?w=600&h=300&fit=crop&auto=format',
    num: '01',
  },
  {
    id: 'grau', name: 'El Grau / PortCastelló', tag: 'INFRAESTRUCTURES', color: '#3A7D44',
    headline: 'El bulevar del litoral porta 4 anys aturat per falta de voluntat política',
    detail: "La connexió del Grau amb el centre és urgent. Rafa coneix la zona per la seua feina a PortCastelló i proposa un calendari vinculant.",
    cta: 'Exigir el bulevar',
    img: 'https://images.unsplash.com/photo-1767045568734-6beff2fa75ff?w=600&h=300&fit=crop&auto=format',
    num: '02',
  },
  {
    id: 'tombatossals', name: 'Tombatossals', tag: 'NETEJA VIÀRIA', color: '#1D1D1B',
    headline: 'Recollida de residus un 30% menys freqüent des del 2022',
    detail: 'La manca dinversió afecta la qualitat de vida de les famílies. Proposta: digitalitzar rutes de recollida.',
    cta: "Sumar-me a la campanya",
    img: 'https://images.unsplash.com/photo-1706954456547-9996e9bebc0f?w=600&h=300&fit=crop&auto=format',
    num: '03',
  },
  {
    id: 'fadrell', name: 'Fadrell', tag: 'URBANISME', color: '#D12339',
    headline: 'La reforma del Caminàs paralitzada: 3 anys de treballs interminables',
    detail: "L'execució del PGOU no pot seguir sent improvisada. Rafa coneix on estan els colls de botella.",
    cta: 'Signar la petició',
    img: 'https://images.unsplash.com/photo-1654941135034-2233cfd15a06?w=600&h=300&fit=crop&auto=format',
    num: '04',
  },
  {
    id: 'herrero', name: 'Herrero', tag: 'HABITATGE', color: '#3A7D44',
    headline: "Rehabilitació d'edificis dels anys 70 paralitzada per falta de fons",
    detail: "Herrero concentra alguns dels edificis més antics de Castelló. Proposta: fons Next Generation per rehabilitació integral.",
    img: 'https://images.unsplash.com/photo-1767901934574-bb3f2e4da510?w=600&h=300&fit=crop&auto=format',
    cta: 'Unir-me a la iniciativa',
    num: '05',
  },
  {
    id: 'ribalta', name: 'Ribalta / Centre', tag: 'ESPAIS VERDS', color: '#1D1D1B',
    headline: "El Parc Ribalta necessita una renovació urgent del seu sistema de reg",
    detail: "El pulmó verd de Castelló pateix manca dinversió. Proposta: pla de renovació hídrica i ampliació de biodiversitat urbana.",
    cta: 'Recolzar la proposta',
    img: 'https://images.unsplash.com/photo-1636620949441-7d70a2b7bc98?w=600&h=300&fit=crop&auto=format',
    num: '06',
  },
]

export default function Barrios() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const width = useWindowWidth()
  const isDesktop = width >= 1024

  return (
    <section id="barrios" style={{ backgroundColor: '#F2F4F7', borderBottom: '1.5px solid #1D1D1B' }}>
      {/* Section header bar */}
      <div style={{
        borderBottom: '1.5px solid #1D1D1B',
        display: 'flex', alignItems: 'stretch', justifyContent: 'space-between',
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: isDesktop ? '0 64px' : '0 24px',
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ padding: isDesktop ? '36px 0' : '24px 0' }}>
            <div style={{
              fontFamily: 'Inter', fontWeight: 600, fontSize: 10,
              letterSpacing: '0.12em', color: '#9CA3AF', textTransform: 'uppercase',
              marginBottom: 8,
            }}>
              Fiscalització territorial
            </div>
            <h2 style={{
              fontFamily: 'Montserrat, sans-serif', fontWeight: 900,
              fontSize: isDesktop ? 36 : 22, letterSpacing: '-0.03em',
              color: '#1D1D1B', margin: 0, lineHeight: 1.05, textTransform: 'uppercase',
            }}>
              Barris de Castelló
            </h2>
          </div>
          {isDesktop && (
            <button type="button"
              style={{
                padding: '12px 24px', border: '1.5px solid #1D1D1B',
                fontFamily: 'Montserrat', fontWeight: 800, fontSize: 11,
                color: '#1D1D1B', backgroundColor: 'transparent', cursor: 'pointer',
                letterSpacing: '0.06em', textTransform: 'uppercase',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1D1D1B'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#1D1D1B' }}
            >
              Veure tots els barris →
            </button>
          )}
        </div>
      </div>

      {/* Cards */}
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        padding: isDesktop ? '0 64px' : '0',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? 'repeat(3, 1fr)' : '1fr',
          gap: 0,
        }}>
          {BARRIO_DATA.map((b, idx) => {
            const isOpen = expanded === b.id
            const isLastRow = isDesktop ? idx >= 3 : true
            const isRightCol = isDesktop && (idx % 3 === 2)

            return (
              <div key={b.id}
                style={{
                  backgroundColor: '#fff',
                  borderRight: isRightCol ? 'none' : (isDesktop ? '1.5px solid #1D1D1B' : 'none'),
                  borderBottom: '1.5px solid #1D1D1B',
                  transition: 'background-color 0.15s',
                }}
              >
                {/* Image */}
                <div style={{ position: 'relative', height: isDesktop ? 180 : 140, overflow: 'hidden' }}>
                  <img src={b.img} alt={b.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(15%)', transition: 'transform 0.4s' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(29,29,27,0.75) 100%)' }} />
                  {/* Number */}
                  <div style={{
                    position: 'absolute', top: 14, right: 14,
                    fontFamily: 'Montserrat', fontWeight: 900, fontSize: 32,
                    color: 'rgba(255,255,255,0.15)', lineHeight: 1, letterSpacing: '-0.04em',
                  }}>
                    {b.num}
                  </div>
                  {/* Tag */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0,
                    backgroundColor: b.color, color: '#fff',
                    fontFamily: 'Montserrat', fontWeight: 700, fontSize: 9,
                    letterSpacing: '0.1em', padding: '5px 12px',
                  }}>
                    {b.tag}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: isDesktop ? '20px 24px' : '18px 24px' }}>
                  <h3 style={{
                    fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
                    fontSize: 14, letterSpacing: '0.01em',
                    color: '#1D1D1B', margin: '0 0 8px', textTransform: 'uppercase',
                  }}>
                    {b.name}
                  </h3>
                  <p style={{
                    fontFamily: 'Inter', fontSize: 13, color: '#374151',
                    lineHeight: 1.6, margin: '0 0 14px',
                  }}>
                    {b.headline}
                  </p>

                  {isOpen && (
                    <p style={{ fontFamily: 'Inter', fontSize: 12, color: '#6B7280', lineHeight: 1.65, margin: '0 0 14px', borderLeft: `2px solid ${b.color}`, paddingLeft: 12 }}>
                      {b.detail}
                    </p>
                  )}

                  <div style={{ display: 'flex', alignItems: 'stretch', gap: 0, borderTop: '1px solid #E5E7EB', marginTop: 4 }}>
                    <button type="button"
                      style={{
                        flex: 1, padding: '10px 0', backgroundColor: b.color, color: '#fff',
                        border: 'none', cursor: 'pointer',
                        fontFamily: 'Montserrat', fontWeight: 700, fontSize: 11,
                        letterSpacing: '0.06em', textTransform: 'uppercase',
                        textAlign: 'left', paddingLeft: 14,
                        transition: 'opacity 0.15s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                      onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                    >
                      {b.cta}
                    </button>
                    <button type="button" onClick={() => setExpanded(isOpen ? null : b.id)}
                      style={{
                        width: 44, flexShrink: 0,
                        border: 'none', borderLeft: '1px solid rgba(255,255,255,0.3)',
                        backgroundColor: b.color, color: '#fff',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        opacity: 0.8,
                      }}
                      aria-label={isOpen ? 'Veure menys' : 'Veure més'}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                        style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                        <path d="M3 5l4 4 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {!isDesktop && (
          <div style={{ padding: '0 24px 24px' }}>
            <button type="button"
              style={{
                width: '100%', marginTop: 20, padding: '14px 24px',
                backgroundColor: 'transparent', border: '1.5px solid #1D1D1B',
                fontFamily: 'Montserrat', fontWeight: 800, fontSize: 12,
                color: '#1D1D1B', cursor: 'pointer', letterSpacing: '0.06em', textTransform: 'uppercase',
              }}>
              Veure tots els barris de Castelló →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
