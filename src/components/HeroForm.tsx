import { useState } from 'react'
import { useWindowWidth } from '../hooks/useWindowWidth'

const BARRIOS = [
  'Almalafa', 'Av. Mar / Serradal', 'Benicarlet', 'Censal', 'El Grau',
  'El Pinar', 'Fadrell', 'Herrero', "L'Alzina", 'La Llotja',
  'La Magnòlia', 'La Roqueta', 'Les Alqueries', 'Lledoners', 'Nord / Av. Lidón',
  'Plaça de Borriana', 'Poblenou del Mar', 'Raval Universitari', 'Ribalta',
  'Sant Agustí', 'Sant Joan', 'Sant Llorenç', 'Sequiol', 'Tombatossals',
  'Tram Oest', 'Universitat', 'Zona Port / PortCastelló',
]

type Step = 'form' | 'thanks' | 'join'

const inputStyle = {
  width: '100%', padding: '13px 14px',
  border: '1.5px solid #D1D5DB',
  fontFamily: 'Inter', fontSize: 15, color: '#1D1D1B',
  backgroundColor: '#fff', outline: 'none',
  transition: 'border-color 0.15s',
}

const labelStyle = {
  fontFamily: 'Inter', fontSize: 11, fontWeight: 600 as const,
  color: '#6B7280', letterSpacing: '0.08em',
  display: 'block' as const, marginBottom: 6,
  textTransform: 'uppercase' as const,
}

export default function HeroForm() {
  const width = useWindowWidth()
  const isDesktop = width >= 1024
  const [step, setStep] = useState<Step>('form')
  const [barrio, setBarrio] = useState('')
  const [msg, setMsg] = useState('')
  const [barrioOpen, setBarrioOpen] = useState(false)
  const [barrioSearch, setBarrioSearch] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [gdpr, setGdpr] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const filtered = BARRIOS.filter(b => b.toLowerCase().includes(barrioSearch.toLowerCase()))

  const handleSend = () => {
    const errs: string[] = []
    if (!barrio) errs.push('Selecciona el teu barri')
    if (!msg.trim()) errs.push('Descriu la teua proposta o queixa')
    setErrors(errs)
    if (errs.length === 0) setStep('thanks')
  }

  const handleJoin = () => {
    if (!gdpr) { setErrors(['Accepta la política de privacitat per continuar']); return }
    setErrors([])
    setStep('join')
  }

  const formPanel = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {/* Form header */}
      <div style={{ borderBottom: '1.5px solid #1D1D1B', padding: isDesktop ? '28px 40px' : '20px 24px' }}>
        <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: isDesktop ? 18 : 16, color: '#1D1D1B', letterSpacing: '-0.01em', marginBottom: 4 }}>
          Envia la teua proposta
        </div>
        <div style={{ fontFamily: 'Inter', fontSize: 12, color: '#9CA3AF', letterSpacing: '0.02em' }}>
          Tots els missatges arriben directament a Rafa Simó
        </div>
      </div>

      {step === 'form' && (
        <div style={{ padding: isDesktop ? '32px 40px' : '24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Barrio */}
          <div style={{ position: 'relative' }}>
            <label style={labelStyle}>El teu barri *</label>
            <button type="button" onClick={() => setBarrioOpen(!barrioOpen)}
              style={{
                ...inputStyle,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                cursor: 'pointer', textAlign: 'left',
                borderColor: barrio ? '#1D1D1B' : '#D1D5DB',
                padding: '13px 14px',
              }}>
              <span style={{ color: barrio ? '#1D1D1B' : '#9CA3AF', fontSize: 15, fontFamily: 'Inter' }}>
                {barrio || 'Selecciona el teu barri…'}
              </span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                style={{ transform: barrioOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}>
                <path d="M3 5l4 4 4-4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {barrioOpen && (
              <div style={{
                position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 20,
                backgroundColor: '#fff', border: '1.5px solid #1D1D1B',
                borderTop: 'none', boxShadow: '4px 4px 0 #1D1D1B',
              }}>
                <div style={{ borderBottom: '1px solid #E5E7EB', padding: '8px 12px' }}>
                  <input autoFocus type="text" placeholder="Busca el teu barri…"
                    value={barrioSearch} onChange={e => setBarrioSearch(e.target.value)}
                    style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'Inter', fontSize: 14, color: '#1D1D1B', backgroundColor: 'transparent' }} />
                </div>
                <div style={{ maxHeight: 200, overflowY: 'auto' }}>
                  {filtered.map(b => (
                    <button key={b} type="button"
                      onClick={() => { setBarrio(b); setBarrioOpen(false); setBarrioSearch('') }}
                      style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 14px', border: 'none', backgroundColor: 'transparent', fontFamily: 'Inter', fontSize: 14, color: '#1D1D1B', cursor: 'pointer', borderBottom: '1px solid #F9FAFB' }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F2F4F7')}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >{b}</button>
                  ))}
                  {filtered.length === 0 && <div style={{ padding: 14, color: '#9CA3AF', fontSize: 13, fontFamily: 'Inter' }}>No trobat</div>}
                </div>
              </div>
            )}
          </div>

          {/* Textarea */}
          <div>
            <label style={labelStyle}>La teua proposta o queixa *</label>
            <textarea rows={6} value={msg} onChange={e => setMsg(e.target.value)}
              placeholder="Escriu lliurement... neteja, sanitat, il·luminació, trànsit, espais verds…"
              style={{
                ...inputStyle, resize: 'none', lineHeight: 1.65,
                borderColor: msg ? '#1D1D1B' : '#D1D5DB',
              }}
              onFocus={e => (e.currentTarget.style.borderColor = '#1D1D1B')}
              onBlur={e => (e.currentTarget.style.borderColor = msg ? '#1D1D1B' : '#D1D5DB')}
            />
            <div style={{ textAlign: 'right', fontSize: 10, color: '#9CA3AF', marginTop: 4, fontFamily: 'Inter', letterSpacing: '0.04em' }}>
              {msg.length} CARÀCTERS
            </div>
          </div>

          {errors.length > 0 && (
            <div style={{ backgroundColor: '#FEF2F2', borderLeft: '3px solid #D12339', padding: '10px 14px' }}>
              {errors.map(e => <p key={e} style={{ margin: 0, color: '#D12339', fontSize: 12, fontFamily: 'Inter', letterSpacing: '0.02em' }}>— {e}</p>)}
            </div>
          )}

          <button type="button" onClick={handleSend}
            style={{
              width: '100%', padding: '16px 24px',
              backgroundColor: '#D12339', color: '#fff',
              border: 'none', cursor: 'pointer',
              fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
              fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase',
              transition: 'background-color 0.15s',
              boxShadow: '3px 3px 0 #8B1520',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#B01E2F')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#D12339')}
          >
            Enviar Proposta →
          </button>

          <p style={{ fontFamily: 'Inter', fontSize: 10, color: '#9CA3AF', textAlign: 'center', margin: 0, letterSpacing: '0.04em' }}>
            DADES TRACTADES AMB CONFIDENCIALITAT ·{' '}
            <a href="#" style={{ color: '#D12339' }}>POLÍTICA DE PRIVACITAT</a>
          </p>
        </div>
      )}

      {step === 'thanks' && (
        <div style={{ padding: isDesktop ? '32px 40px' : '24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Thanks header */}
          <div style={{ borderLeft: '4px solid #3A7D44', paddingLeft: 16 }}>
            <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 20, color: '#1D1D1B', letterSpacing: '-0.02em', marginBottom: 4 }}>
              Gràcies per la teua proposta
            </div>
            <div style={{ fontFamily: 'Inter', fontSize: 13, color: '#6B7280', lineHeight: 1.6 }}>
              Compartim la teua preocupació per <strong style={{ color: '#1D1D1B' }}>{barrio}</strong>.
              Rafa Simó la llegirà personalment.
            </div>
          </div>

          <div style={{ backgroundColor: '#F2F4F7', borderLeft: '3px solid #D12339', padding: '14px 16px' }}>
            <p style={{ fontFamily: 'Inter', fontSize: 13, color: '#1D1D1B', margin: 0, lineHeight: 1.6 }}>
              <strong>Volem que formis part de la solució.</strong> Suma't a l'Equip Rafa.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={labelStyle}>Nom i cognoms</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="El teu nom…"
                style={inputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#1D1D1B')}
                onBlur={e => (e.currentTarget.style.borderColor = '#D1D5DB')}
              />
            </div>
            <div>
              <label style={labelStyle}>Telèfon / WhatsApp</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+34 600 000 000"
                style={inputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#1D1D1B')}
                onBlur={e => (e.currentTarget.style.borderColor = '#D1D5DB')}
              />
            </div>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
              <div onClick={() => setGdpr(!gdpr)}
                style={{
                  width: 18, height: 18, flexShrink: 0, marginTop: 2,
                  border: `2px solid ${gdpr ? '#D12339' : '#D1D5DB'}`,
                  backgroundColor: gdpr ? '#D12339' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}>
                {gdpr && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </div>
              <span style={{ fontFamily: 'Inter', fontSize: 11, color: '#6B7280', lineHeight: 1.6, letterSpacing: '0.01em' }}>
                Accepte el tractament de les meues dades per PSPV-PSOE / Equip Rafa.{' '}
                <a href="#" style={{ color: '#D12339' }}>Política de Privacitat</a>
              </span>
            </label>
          </div>

          {errors.length > 0 && (
            <div style={{ backgroundColor: '#FEF2F2', borderLeft: '3px solid #D12339', padding: '10px 14px' }}>
              {errors.map(e => <p key={e} style={{ margin: 0, color: '#D12339', fontSize: 12, fontFamily: 'Inter' }}>— {e}</p>)}
            </div>
          )}

          <button type="button" onClick={handleJoin}
            style={{
              width: '100%', padding: '16px 24px', backgroundColor: '#D12339', color: '#fff',
              border: 'none', cursor: 'pointer', fontFamily: 'Montserrat', fontWeight: 800,
              fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase',
              boxShadow: '3px 3px 0 #8B1520',
            }}>
            Suma't a l'Equip →
          </button>
        </div>
      )}

      {step === 'join' && (
        <div style={{ padding: isDesktop ? '40px' : '28px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 4, height: 48, backgroundColor: '#3A7D44', flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 22, letterSpacing: '-0.02em', color: '#1D1D1B', lineHeight: 1.2 }}>
                Benvingut/da{name ? `, ${name.split(' ')[0]}` : ''}!
              </div>
              <div style={{ fontFamily: 'Inter', fontSize: 13, color: '#6B7280', marginTop: 4 }}>Ja formes part de l'Equip Rafa</div>
            </div>
          </div>
          <div style={{ border: '1.5px solid #E5E7EB', padding: '20px' }}>
            {['Rebràs un WhatsApp de confirmació', "T'invitarem al grup de voluntariat del teu barri", 'Participa en les properes accions de carrer'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginTop: i > 0 ? 14 : 0 }}>
                <span style={{ color: '#D12339', fontWeight: 800, fontSize: 13, fontFamily: 'Montserrat', flexShrink: 0, lineHeight: 1.5 }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{ fontFamily: 'Inter', fontSize: 13, color: '#374151', lineHeight: 1.55 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  return (
    <section id="hero" style={{ paddingTop: isDesktop ? 64 : 52, backgroundColor: '#FAFAFA' }}>
      {isDesktop ? (
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          minHeight: 'calc(100vh - 64px)',
          borderBottom: '1.5px solid #1D1D1B',
        }}>
          {/* Left — editorial copy */}
          <div style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
            padding: '80px 64px',
            borderRight: '1.5px solid #1D1D1B',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Full bleed image */}
            <div style={{ position: 'absolute', inset: 0 }}>
              <img
                src="https://images.unsplash.com/photo-1759434613840-236d826a99e5?w=900&h=900&fit=crop&auto=format&crop=center"
                alt="Carrer de Castelló amb veïns"
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(20%)' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(29,29,27,0.92) 0%, rgba(29,29,27,0.4) 60%, transparent 100%)' }} />
            </div>

            {/* Tag */}
            <div style={{
              position: 'absolute', top: 40, left: 64,
              backgroundColor: '#D12339', color: '#fff',
              fontFamily: 'Montserrat', fontWeight: 700, fontSize: 10,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '6px 14px',
            }}>
              Castelló 2027
            </div>

            {/* Vertical rule */}
            <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 1, backgroundColor: 'rgba(255,255,255,0.1)' }} />

            {/* Copy */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h1 style={{
                fontFamily: 'Montserrat, sans-serif', fontWeight: 900,
                fontSize: 58, lineHeight: 0.98, letterSpacing: '-0.04em',
                color: '#fff', margin: '0 0 24px', textTransform: 'uppercase',
              }}>
                Castelló<br />
                <span style={{ color: '#D12339' }}>eres tu.</span>
              </h1>
              <p style={{
                fontFamily: 'Inter', fontSize: 16, color: 'rgba(255,255,255,0.72)',
                lineHeight: 1.7, margin: '0 0 40px', maxWidth: 420,
              }}>
                Rafa Simó vol escoltar-te. Escriu lliurement sobre els problemes o millores de la teua zona.
              </p>

              {/* Stats — horizontal rule style */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 24, display: 'flex', gap: 40 }}>
                {[{ num: '29', label: 'Barris' }, { num: '+1.200', label: 'Propostes' }, { num: '4', label: 'Eixos' }].map(s => (
                  <div key={s.label}>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 28, color: '#fff', lineHeight: 1, letterSpacing: '-0.03em' }}>{s.num}</div>
                    <div style={{ fontFamily: 'Inter', fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div style={{ backgroundColor: '#FAFAFA', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {formPanel}
          </div>
        </div>
      ) : (
        /* Mobile */
        <div>
          <div style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1759434613840-236d826a99e5?w=800&h=520&fit=crop&auto=format"
              alt="Carrer de Castelló"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', filter: 'grayscale(10%)' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, #FAFAFA 100%)' }} />
            <div style={{ position: 'absolute', top: 20, left: 24, backgroundColor: '#D12339', color: '#fff', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 10, letterSpacing: '0.1em', padding: '5px 12px', textTransform: 'uppercase' }}>
              Castelló 2027
            </div>
          </div>

          <div style={{ padding: '0 0 40px', borderBottom: '1.5px solid #1D1D1B' }}>
            <div style={{ padding: '0 24px 28px' }}>
              <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 34, lineHeight: 1.0, letterSpacing: '-0.04em', color: '#1D1D1B', margin: '0 0 12px', textTransform: 'uppercase' }}>
                Castelló<br /><span style={{ color: '#D12339' }}>eres tu.</span>
              </h1>
              <div style={{ width: 32, height: 3, backgroundColor: '#D12339', marginBottom: 16 }} />
              <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#6B7280', lineHeight: 1.65, margin: 0 }}>
                Rafa Simó vol escoltar-te sobre els problemes o millores de la teua zona.
              </p>
            </div>
            {formPanel}
          </div>
        </div>
      )}
    </section>
  )
}
