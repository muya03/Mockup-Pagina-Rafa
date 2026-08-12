import { useWindowWidth } from '../hooks/useWindowWidth'

const NAV_COLS = [
  { heading: 'Navegació', links: ['Inici', 'Barris', 'Propostes', "Qui és Rafa?"] },
  { heading: 'Participa', links: ['Voluntariat', 'Envia proposta', 'Grups de WhatsApp', 'Contacte'] },
  { heading: 'Legal', links: ['Política de Privacitat', 'Avís Legal', 'Gestió de Cookies', 'GDPR'] },
]

const SOCIAL = [
  { label: 'X', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.629L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" /></svg> },
  { label: 'Instagram', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg> },
  { label: 'Facebook', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg> },
  { label: 'YouTube', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" /></svg> },
]

export default function Footer() {
  const width = useWindowWidth()
  const isDesktop = width >= 1024

  return (
    <footer style={{ backgroundColor: '#1D1D1B', color: '#fff' }}>
      {/* Top band */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: isDesktop ? '0 64px' : '0 24px' }}>
          <div style={{
            display: 'flex', alignItems: 'stretch', justifyContent: 'space-between',
            flexDirection: isDesktop ? 'row' : 'column',
          }}>
            {/* Brand */}
            <div style={{ padding: isDesktop ? '48px 0' : '36px 0', borderRight: isDesktop ? '1px solid rgba(255,255,255,0.1)' : 'none', paddingRight: isDesktop ? 64 : 0 }}>
              <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: isDesktop ? 22 : 20, letterSpacing: '0.02em', marginBottom: 6 }}>
                EQUIP<span style={{ color: '#D12339' }}>RAFA</span>
              </div>
              <div style={{ fontFamily: 'Inter', fontSize: 12, color: '#6B7280', marginBottom: 24, letterSpacing: '0.04em' }}>
                Castelló 2027 — La candidatura de la gent
              </div>
              <div style={{ display: 'flex', gap: 0 }}>
                {SOCIAL.map(s => (
                  <a key={s.label} href="#" aria-label={s.label}
                    style={{
                      width: 38, height: 38, border: '1px solid rgba(255,255,255,0.12)',
                      borderRight: 'none',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#6B7280', textDecoration: 'none', transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#D12339'; e.currentTarget.style.borderColor = '#D12339'; e.currentTarget.style.color = '#fff' }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#6B7280' }}
                  >
                    {s.icon}
                  </a>
                ))}
                <div style={{ width: 38, height: 38, border: '1px solid rgba(255,255,255,0.12)' }} />
              </div>
            </div>

            {/* Nav columns */}
            {isDesktop && (
              <div style={{ display: 'flex', flex: 1, paddingLeft: 64 }}>
                {NAV_COLS.map((col, ci) => (
                  <div key={col.heading} style={{
                    flex: 1, padding: '48px 0',
                    paddingLeft: ci > 0 ? 40 : 0,
                    borderLeft: ci > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    marginLeft: ci > 0 ? 40 : 0,
                  }}>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 10, letterSpacing: '0.12em', color: '#4B5563', textTransform: 'uppercase', marginBottom: 20 }}>
                      {col.heading}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {col.links.map(link => (
                        <a key={link} href="#"
                          style={{ fontFamily: 'Inter', fontSize: 13, color: '#6B7280', textDecoration: 'none', transition: 'color 0.15s', letterSpacing: '0.01em' }}
                          onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                          onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {!isDesktop && (
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ padding: '0 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {['Inici', 'Barris', 'Propostes', "Qui és Rafa?", 'Voluntariat', 'Contacte'].map((item, i) => (
                <a key={item} href="#"
                  style={{ fontFamily: 'Inter', fontSize: 12, color: '#6B7280', textDecoration: 'none', padding: '12px 0', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.06)' : 'none', letterSpacing: '0.01em' }}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom bar */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: isDesktop ? '0 64px' : '0 24px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexDirection: isDesktop ? 'row' : 'column', gap: 12, padding: '20px 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 14, height: 14, border: '2px solid #D12339', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <div style={{ width: 6, height: 6, backgroundColor: '#D12339' }} />
            </div>
            <span style={{ fontFamily: 'Inter', fontSize: 11, color: '#4B5563', letterSpacing: '0.04em' }}>
              PSPV–PSOE · © 2027 Equip Rafa · Tots els drets reservats
            </span>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacitat', 'Avís Legal', 'Cookies'].map(item => (
              <a key={item} href="#"
                style={{ fontFamily: 'Inter', fontSize: 10, color: '#4B5563', textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = '#4B5563')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
