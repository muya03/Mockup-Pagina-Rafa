import { useState } from 'react'
import { useWindowWidth } from '../hooks/useWindowWidth'

const NAV_ITEMS = ['Inici', 'Barris', 'Propostes', "Qui és Rafa?", 'Voluntariat']

export default function Header({ visible }: { visible: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState<'VAL' | 'CAS'>('VAL')
  const width = useWindowWidth()
  const isDesktop = width >= 1024

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: '#FAFAFA',
        borderBottom: '1.5px solid #1D1D1B',
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'stretch', justifyContent: 'space-between',
          maxWidth: 1280, margin: '0 auto',
          height: isDesktop ? 64 : 52,
        }}>
          {/* Logo cell */}
          <a href="#" style={{
            textDecoration: 'none',
            display: 'flex', alignItems: 'center',
            padding: isDesktop ? '0 40px 0 64px' : '0 24px',
            borderRight: '1.5px solid #1D1D1B',
          }}>
            <span style={{
              fontFamily: 'Montserrat, sans-serif', fontWeight: 900,
              fontSize: isDesktop ? 18 : 15, letterSpacing: '0.04em',
              color: '#1D1D1B', textTransform: 'uppercase',
            }}>
              Equip<span style={{ color: '#D12339' }}>Rafa</span>
            </span>
          </a>

          {/* Desktop nav — cells */}
          {isDesktop && (
            <nav style={{ display: 'flex', alignItems: 'stretch', flex: 1 }}>
              {NAV_ITEMS.map(item => (
                <a key={item} href="#"
                  style={{
                    display: 'flex', alignItems: 'center',
                    padding: '0 22px',
                    borderRight: '1px solid #E5E7EB',
                    fontFamily: 'Inter, sans-serif', fontWeight: 500,
                    fontSize: 13, color: '#6B7280',
                    textDecoration: 'none', letterSpacing: '0.01em',
                    transition: 'color 0.15s, background-color 0.15s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#1D1D1B'; e.currentTarget.style.backgroundColor = '#F2F4F7' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#6B7280'; e.currentTarget.style.backgroundColor = 'transparent' }}
                >
                  {item}
                </a>
              ))}
            </nav>
          )}

          {/* Right cluster */}
          <div style={{ display: 'flex', alignItems: 'stretch', marginLeft: 'auto' }}>
            {/* Lang toggle */}
            <button onClick={() => setLang(l => l === 'VAL' ? 'CAS' : 'VAL')}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                padding: '0 18px',
                background: 'none', border: 'none',
                borderLeft: '1.5px solid #E5E7EB',
                borderRight: isDesktop ? '1.5px solid #1D1D1B' : 'none',
                cursor: 'pointer',
                fontFamily: 'Inter', fontWeight: 600, fontSize: 11,
                letterSpacing: '0.06em',
              }}
            >
              <span style={{ color: lang === 'VAL' ? '#D12339' : '#9CA3AF' }}>VAL</span>
              <span style={{ color: '#D1D5DB' }}>/</span>
              <span style={{ color: lang === 'CAS' ? '#D12339' : '#9CA3AF' }}>CAS</span>
            </button>

            {/* Desktop CTA */}
            {isDesktop && (
              <a href="#hero"
                style={{
                  display: 'flex', alignItems: 'center',
                  padding: '0 28px',
                  backgroundColor: '#D12339', color: '#fff',
                  fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
                  fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase',
                  textDecoration: 'none', transition: 'background-color 0.15s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#B01E2F')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#D12339')}
              >
                Envia proposta
              </a>
            )}

            {/* Mobile hamburger */}
            {!isDesktop && (
              <button onClick={() => setMenuOpen(o => !o)}
                style={{
                  padding: '0 20px', background: 'none',
                  border: 'none', borderLeft: '1.5px solid #1D1D1B',
                  cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'center', justifyContent: 'center',
                }}
                aria-label="Menú"
              >
                {[0, 1, 2].map(i => (
                  <span key={i} style={{
                    display: 'block', width: 20, height: 1.5,
                    backgroundColor: '#1D1D1B',
                    transition: 'all 0.2s',
                    transform: menuOpen
                      ? i === 0 ? 'rotate(45deg) translateY(6.5px)' : i === 2 ? 'rotate(-45deg) translateY(-6.5px)' : 'scaleX(0)'
                      : 'none',
                  }} />
                ))}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && !isDesktop && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 40, backgroundColor: 'rgba(29,29,27,0.6)' }}
          onClick={() => setMenuOpen(false)}
        >
          <nav style={{
            position: 'absolute', top: 52, right: 0,
            width: 260, backgroundColor: '#FAFAFA',
            borderLeft: '1.5px solid #1D1D1B',
            height: 'calc(100vh - 52px)',
            display: 'flex', flexDirection: 'column',
          }}
            onClick={e => e.stopPropagation()}
          >
            {NAV_ITEMS.map(item => (
              <a key={item} href="#" onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 14,
                  color: '#1D1D1B', textDecoration: 'none',
                  padding: '18px 28px', borderBottom: '1px solid #E5E7EB',
                  letterSpacing: '0.02em', textTransform: 'uppercase',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F2F4F7')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                {item}
              </a>
            ))}
            <a href="#hero" onClick={() => setMenuOpen(false)}
              style={{
                padding: '18px 28px', backgroundColor: '#D12339', color: '#fff',
                textDecoration: 'none', fontFamily: 'Montserrat', fontWeight: 800,
                fontSize: 13, letterSpacing: '0.06em', textTransform: 'uppercase',
                marginTop: 'auto',
              }}
            >
              Envia proposta →
            </a>
          </nav>
        </div>
      )}
    </>
  )
}
