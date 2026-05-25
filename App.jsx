import { useState, useEffect, useRef } from 'react'

import logoFull      from './logo-full.jpg'
import logoMono      from './logo-monogram.jpg'
import taglineLinear from './linear-tagline.jpg'
import imgVisionA    from './vision-aligned.jpg'
import imgValueA     from './value-assured.jpg'
import founderPhoto  from './founder.jpg'

/* ─────────────────────────────────────────
   Scroll-reveal hook
───────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

const PAD = 'clamp(28px, 6vw, 96px)'
const MAX = '1280px'

/* ─────────────────────────────────────────
   Navbar — white background
───────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'About',      href: '#about'      },
    { label: 'Services',   href: '#services'   },
    { label: 'Scheduling', href: '#scheduling' },
    { label: 'Approach',   href: '#approach'   },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Contact',    href: '#contact'    },
  ]

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      height: '72px',
      padding: `0 ${PAD}`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(247,244,239,.97)' : 'rgba(247,244,239,.97)',
      borderBottom: '1px solid var(--border)',
      backdropFilter: 'blur(20px)',
    }}>
      <a href="#" style={{ display:'flex', alignItems:'center', textDecoration:'none' }}>
        <img src={logoFull} alt="Provara"
          style={{ height:'30px', width:'auto', objectFit:'contain' }} />
      </a>

      <nav className="hide-mob" style={{ display:'flex', gap:'36px' }}>
        {links.map(l => <a key={l.label} href={l.href} className="nl">{l.label}</a>)}
      </nav>

      <a href="#contact" className="btn-solid hide-mob"
        style={{ padding:'11px 24px', fontSize:'10px' }}>
        Schedule Consultation
      </a>

      {/* Mobile burger */}
      <button className="show-mob"
        onClick={() => setOpen(!open)}
        style={{ background:'none', border:'none', cursor:'pointer', padding:'8px', flexDirection:'column', gap:'5px' }}
        aria-label="Toggle menu">
        {[0,1,2].map(i => (
          <span key={i} style={{
            display:'block', width:'22px', height:'1px',
            background:'var(--ink)', transition:'all .3s',
            transform: open && i===0 ? 'rotate(45deg) translate(4px,4px)'
                     : open && i===2 ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
            opacity: open && i===1 ? 0 : 1,
          }} />
        ))}
      </button>

      {open && (
        <div style={{
          position:'fixed', inset:0, top:'72px',
          background:'rgba(247,244,239,.99)',
          display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', gap:'36px',
          zIndex:199,
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} className="nl"
              style={{ fontSize:'18px', letterSpacing:'.15em' }}
              onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="btn-solid" onClick={() => setOpen(false)}>
            Schedule Consultation
          </a>
        </div>
      )}
    </header>
  )
}

/* ─────────────────────────────────────────
   Hero — light, editorial, commanding
───────────────────────────────────────── */
function Hero() {
  return (
    <section style={{
      position:'relative',
      minHeight:'100vh',
      display:'flex', alignItems:'center',
      background:'var(--cream)',
      overflow:'hidden',
    }}>
      {/* Subtle grid */}
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        backgroundImage:`
          linear-gradient(rgba(0,0,0,.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,.04) 1px, transparent 1px)
        `,
        backgroundSize:'80px 80px',
      }} />

      {/* VA monogram watermark — top-right, very faint */}
      <div className="vapulse" style={{
        position:'absolute', right:'-2%', top:'50%',
        transform:'translateY(-50%)',
        pointerEvents:'none', width:'clamp(320px,46vw,620px)',
      }}>
        <img src={logoMono} alt=""
          style={{ width:'100%', objectFit:'contain', opacity:.07 }} />
      </div>

      {/* Amber left bar */}
      <div style={{
        position:'absolute', left:0, top:'20%', bottom:'20%',
        width:'3px',
        background:'linear-gradient(to bottom, transparent, var(--amber) 35%, var(--amber) 65%, transparent)',
        opacity:.5,
      }} />

      {/* Content */}
      <div style={{
        position:'relative', zIndex:2,
        padding:`clamp(100px,12vw,140px) ${PAD} 80px`,
        maxWidth:'860px',
      }}>

        {/* Eyebrow */}
        <div className="ha1" style={{
          display:'flex', alignItems:'center', gap:'14px', marginBottom:'44px',
        }}>
          <span style={{ display:'block', width:'32px', height:'1px', background:'var(--amber)' }} />
          <span style={{
            fontFamily:'var(--sans)', fontWeight:400,
            fontSize:'10px', letterSpacing:'.28em',
            textTransform:'uppercase', color:'var(--muted)',
          }}>
            Vision Aligned &nbsp;·&nbsp; Value Assured
          </span>
        </div>

        {/* Headline */}
        <h1 style={{ margin:'0 0 24px' }}>
          <div className="ha2 display" style={{ fontSize:'clamp(52px,7vw,96px)', color:'var(--ink)' }}>
            Strategic
          </div>
          <div className="ha3 display" style={{
            fontSize:'clamp(52px,7vw,96px)',
            color:'var(--amber)',
            fontStyle:'italic',
          }}>
            Construction
          </div>
          <div className="ha4 display" style={{ fontSize:'clamp(52px,7vw,96px)', color:'var(--ink)' }}>
            Leadership.
          </div>
        </h1>

        {/* Rule */}
        <div className="hline rule-amber" style={{ marginBottom:'28px' }} />

        {/* Sub */}
        <p className="ha5" style={{
          fontFamily:'var(--sans)', fontWeight:300,
          fontSize:'clamp(15px,1.5vw,18px)',
          lineHeight:1.9, color:'var(--mid)',
          maxWidth:'520px', marginBottom:'48px',
        }}>
          Construction management, CPM scheduling, owner's representation,
          and development advisory — for projects that cannot afford failure.
        </p>

        {/* CTAs */}
        <div className="ha6" style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
          <a href="#contact" className="btn-solid">
            Schedule Consultation <span>→</span>
          </a>
          <a href="#services" className="btn-outline-dark">
            View Services
          </a>
        </div>

        {/* Brand badges */}
        <div className="ha6" style={{ display:'flex', gap:'24px', marginTop:'56px', flexWrap:'wrap', alignItems:'center' }}>
          <img src={imgVisionA} alt="Vision Aligned"
            style={{ height:'68px', width:'auto', objectFit:'contain' }} />
          <img src={imgValueA} alt="Value Assured"
            style={{ height:'68px', width:'auto', objectFit:'contain' }} />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="sbounce" style={{
        position:'absolute', bottom:'36px',
        left:`clamp(28px,6vw,96px)`,
        display:'flex', flexDirection:'column', alignItems:'center', gap:'8px',
      }}>
        <div style={{ width:'1px', height:'44px', background:'linear-gradient(to bottom, transparent, var(--muted))' }} />
        <div style={{ width:'4px', height:'4px', borderRadius:'50%', background:'var(--muted)' }} />
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Tagline ribbon
───────────────────────────────────────── */
function TaglineRibbon() {
  return (
    <div style={{
      background:'var(--white)',
      borderTop:'1px solid var(--border)',
      borderBottom:'1px solid var(--border)',
      padding:'16px 0',
    }}>
      <div style={{ maxWidth:MAX, margin:'0 auto', padding:`0 ${PAD}`,
        display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'24px' }}>
        <img src={taglineLinear} alt="VA · Vision Aligned"
          style={{ height:'24px', width:'auto', objectFit:'contain' }} />
        <div style={{ display:'flex', gap:'32px', flexWrap:'wrap' }}>
          {['Construction Management','CPM Scheduling',"Owner's Representation",'Development Advisory'].map((t,i) => (
            <span key={t} style={{
              fontFamily:'var(--sans)', fontWeight:400,
              fontSize:'10px', letterSpacing:'.18em',
              textTransform:'uppercase', color:'var(--muted)',
              display:'flex', alignItems:'center', gap:'10px',
            }}>
              {i>0 && <span style={{ display:'block', width:'3px', height:'3px', borderRadius:'50%', background:'var(--amber-bd)', flexShrink:0 }} />}
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   About
───────────────────────────────────────── */
function About() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="about" style={{
      background:'var(--white)',
      padding:`clamp(80px,10vw,140px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MAX, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(48px,8vw,100px)', alignItems:'center' }} className="grid-2">

        {/* Left */}
        <div ref={r1} className="reveal">
          <span className="sec-label">About Provara</span>
          <h2 className="display" style={{ fontSize:'clamp(34px,3.8vw,52px)', color:'var(--ink)', marginBottom:'24px' }}>
            Built on precision.<br />
            <em style={{ color:'var(--amber)' }}>Delivered with authority.</em>
          </h2>

          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'16px', lineHeight:2, color:'var(--mid)', marginBottom:'24px' }}>
            Provara was founded to fill the gap between owners who need results
            and construction teams that need direction. We bring owner-side
            leadership, systems thinking, and field-level accountability to
            every engagement — from pre-development through closeout.
          </p>
          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'16px', lineHeight:2, color:'var(--mid)', marginBottom:'40px' }}>
            Every project we touch benefits from a disciplined framework:
            rigorous CPM scheduling, proactive risk management, and
            documentation that protects the owner at every decision point.
          </p>

          {/* Tagline quote */}
          <blockquote style={{
            padding:'22px 0 22px 22px',
            borderLeft:'2px solid var(--amber)',
            background:'var(--amber-bg)',
            paddingRight:'22px',
          }}>
            <p style={{
              fontFamily:'var(--serif)', fontStyle:'italic',
              fontWeight:400, fontSize:'clamp(16px,1.5vw,20px)',
              lineHeight:1.75, color:'var(--charcoal)', margin:0,
            }}>
              "Projects fail in the gaps between responsibility and accountability.
              We close those gaps."
            </p>
          </blockquote>
        </div>

        {/* Right — VA + badges */}
        <div ref={r2} className="reveal d2" style={{ display:'flex', flexDirection:'column', gap:'36px', alignItems:'flex-start' }}>
          <div style={{ position:'relative', display:'inline-block' }}>
            <img src={logoMono} alt="VA monogram"
              style={{ width:'clamp(100px,12vw,150px)', objectFit:'contain' }} />
            <div style={{
              position:'absolute', bottom:'-12px', right:'-12px',
              width:'64px', height:'64px',
              border:'1px solid var(--amber-bd)',
            }} />
          </div>

          <div style={{ display:'flex', gap:'20px', flexWrap:'wrap' }}>
            <img src={imgVisionA} alt="Vision Aligned"
              style={{ height:'90px', width:'auto', objectFit:'contain' }} />
            <img src={imgValueA} alt="Value Assured"
              style={{ height:'90px', width:'auto', objectFit:'contain' }} />
          </div>

          {/* Credentials */}
          <div style={{ display:'flex', flexDirection:'column', gap:'12px', width:'100%' }}>
            <div style={{
              fontFamily:'var(--sans)', fontWeight:500,
              fontSize:'10px', letterSpacing:'.22em', textTransform:'uppercase',
              color:'var(--muted)', marginBottom:'4px',
            }}>
              Credentials & Affiliations
            </div>
            {[
              { code:'PMP',  desc:'Project Management Professional — PMI' },
              { code:'CCM',  desc:'Certified Construction Manager — CMAA' },
              { code:'MCM',  desc:'Master of Construction Management — UT Arlington' },
              { code:'CMAA', desc:'Program Chair, South Central Texas Chapter' },
              { code:'ABET', desc:'Program Evaluator — STEM Accreditation' },
            ].map(c => (
              <div key={c.code} style={{
                display:'flex', alignItems:'center', gap:'16px',
                padding:'10px 0',
                borderBottom:'1px solid var(--border)',
              }}>
                <div style={{
                  flexShrink:0, width:'44px', height:'28px',
                  border:'1px solid var(--amber-bd)',
                  background:'var(--amber-bg)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontFamily:'var(--sans)', fontWeight:500,
                  fontSize:'9px', letterSpacing:'.1em',
                  color:'var(--amber)',
                }}>
                  {c.code}
                </div>
                <span style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'13px', color:'var(--mid)' }}>
                  {c.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Services — warm sand bg
───────────────────────────────────────── */
const SERVICES = [
  { n:'01', title:"Owner's Representation",       body:"Independent owner-side advocacy through design, procurement, and construction. Your interests protected at every decision point — not your contractor's." },
  { n:'02', title:'Construction Management',       body:"Full program oversight from groundbreaking through closeout: contractor coordination, schedule control, quality assurance, and cost management." },
  { n:'03', title:'Capital Project Advisory',      body:"Strategic guidance on delivery methods, budget structuring, procurement strategy, and risk allocation for major capital investments." },
  { n:'04', title:'Development Consulting',        body:"Pre-development advisory covering feasibility, entitlement strategy, design management, and delivery planning for ground-up development." },
  { n:'05', title:'Facilities & Asset Strategy',   body:"Long-range planning, operational readiness, and asset management frameworks that protect the value of built environments over time." },
  { n:'06', title:'Due Diligence & Risk Oversight', body:"Independent technical review, project audits, and risk assessments for investors, lenders, and acquirers evaluating construction exposure." },
  { n:'07', title:'Program Management',            body:"Multi-site, multi-phase program oversight with standardized reporting, governance, and controls from a single accountable point of contact." },
  { n:'08', title:'Contractor Coordination',       body:"Structured RFI and submittal management, interface coordination across trades, and documentation frameworks that prevent disputes." },
]

function Services() {
  const rHead = useReveal()
  return (
    <section id="services" style={{
      background:'var(--sand)',
      padding:`clamp(80px,10vw,140px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MAX, margin:'0 auto' }}>

        <div ref={rHead} className="reveal" style={{ marginBottom:'64px', display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'24px' }}>
          <div>
            <span className="sec-label">What We Do</span>
            <h2 className="display" style={{ fontSize:'clamp(34px,4.2vw,60px)', color:'var(--ink)', maxWidth:'480px', margin:0 }}>
              Services built for<br />
              <em style={{ color:'var(--amber)' }}>owners who demand more.</em>
            </h2>
          </div>
          <a href="#contact" className="btn-solid">Request a Consultation →</a>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))',
          gap:'1px',
          background:'var(--border)',
          border:'1px solid var(--border)',
        }}>
          {SERVICES.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.n} ref={r} className={`reveal d${Math.min((i%4)+1,5)} svc-card`}>
                <div style={{
                  fontFamily:'var(--serif)', fontStyle:'italic',
                  fontWeight:300, fontSize:'13px',
                  color:'var(--amber)', marginBottom:'16px',
                }}>
                  {s.n}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.5vw,22px)',
                  color:'var(--ink)', lineHeight:1.3, marginBottom:'12px',
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily:'var(--sans)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'var(--mid)', margin:0,
                }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Scheduling — dark section for contrast
───────────────────────────────────────── */
const SCHED = [
  { code:'CPM',  title:'CPM Schedule Development',        body:"Baseline schedules built to Critical Path Method standards — activity-sequenced, resource-loaded, and structured to withstand owner, lender, and contractor review." },
  { code:'P6',   title:'Primavera P6 & MS Project',        body:"Expert delivery in both platforms. Schedules your field team can execute on and your PM can defend in any review meeting." },
  { code:'UPD',  title:'Schedule Updates & Maintenance',   body:"Periodic updates with variance analysis, look-ahead windows, and clear narrative reporting — written in plain English, not just Gantt charts." },
  { code:'DEL',  title:'Delay Analysis & Claims Support',  body:"Forensic schedule analysis, time impact assessments, and contemporaneous documentation that protects your position in disputes." },
  { code:'REC',  title:'Recovery Scheduling',              body:"When a project falls behind, we identify critical path bottlenecks, model recovery scenarios, and build executable acceleration plans." },
  { code:'OWN',  title:"Owner's Schedule Review",          body:"Independent audit of contractor-submitted schedules — finding gaps, logic errors, and unrealistic durations before they compound." },
]

function Scheduling() {
  const rHead = useReveal()
  return (
    <section id="scheduling" style={{
      background:'var(--dark)',
      padding:`clamp(80px,10vw,140px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MAX, margin:'0 auto' }}>

        <div ref={rHead} className="reveal" style={{ marginBottom:'80px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(32px,6vw,80px)', alignItems:'end' }} className="grid-2">
            <div>
              <span className="sec-label">Scheduling Services</span>
              <h2 className="display" style={{ fontSize:'clamp(34px,4.2vw,60px)', color:'var(--white)' }}>
                Schedules that<br />
                <em style={{ color:'var(--amber)' }}>survive scrutiny.</em>
              </h2>
            </div>
            <div>
              <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'16px', lineHeight:2, color:'rgba(255,255,255,.55)', marginBottom:'28px' }}>
                Most schedules are built to satisfy a contract clause, not to
                manage a project. We build CPM schedules that are
                field-executable, legally defensible, and genuinely useful —
                from bid phase through substantial completion.
              </p>
              <a href="#contact" className="btn-solid">
                Discuss Your Schedule →
              </a>
            </div>
          </div>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(300px,1fr))',
          gap:'1px',
          background:'rgba(255,255,255,.06)',
          border:'1px solid rgba(255,255,255,.07)',
        }}>
          {SCHED.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.code} ref={r} className={`reveal d${Math.min((i%3)+1,5)}`}
                style={{
                  padding:'44px 40px',
                  background:'var(--dark)',
                  borderTop:'2px solid transparent',
                  transition:'border-color .4s, background .4s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor='var(--amber)'; e.currentTarget.style.background='rgba(200,121,10,.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor='transparent';  e.currentTarget.style.background='var(--dark)'; }}
              >
                <div style={{
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                  padding:'4px 10px',
                  border:'1px solid rgba(200,121,10,.35)',
                  background:'rgba(200,121,10,.08)',
                  fontFamily:'var(--sans)', fontWeight:500,
                  fontSize:'9px', letterSpacing:'.18em',
                  color:'var(--amber)', marginBottom:'18px',
                }}>
                  {s.code}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.5vw,21px)',
                  color:'#fff', lineHeight:1.3, marginBottom:'12px',
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily:'var(--sans)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'rgba(255,255,255,.45)', margin:0,
                }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>

        {/* Callout strip */}
        <div ref={useReveal()} className="reveal" style={{
          marginTop:'2px',
          padding:'32px 40px',
          background:'rgba(200,121,10,.1)',
          border:'1px solid rgba(200,121,10,.2)',
          borderTop:'2px solid var(--amber)',
          display:'flex', alignItems:'center', justifyContent:'space-between',
          flexWrap:'wrap', gap:'24px',
        }}>
          <p style={{
            fontFamily:'var(--serif)', fontWeight:400,
            fontSize:'clamp(16px,1.5vw,19px)',
            color:'rgba(255,255,255,.8)', margin:0, maxWidth:'560px',
          }}>
            Every schedule includes a written narrative, logic summary, and
            critical path explanation in plain English — not just a Gantt chart.
          </p>
          <a href="#contact" className="btn-solid" style={{ flexShrink:0 }}>
            Get a Schedule Quote →
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Approach — white
───────────────────────────────────────── */
const STEPS = [
  { n:'01', title:'Align Before You Build',       body:"Every engagement begins with a deep diagnostic — scope, risk, team capability, and owner objectives. Misalignment at the start compounds exponentially through construction." },
  { n:'02', title:'Build Defensible Systems',     body:"We install the reporting structures, documentation standards, and decision protocols that give owners real-time visibility and legal defensibility throughout execution." },
  { n:'03', title:'Close the Gaps',               body:"Most projects fail in the white space between contracts. We identify those gaps early and assign ownership before they become disputes or claims." },
  { n:'04', title:'Deliver With Accountability',  body:"We measure success against your objectives — not industry averages. On-budget, on-schedule, and operationally ready is the standard we hold ourselves to." },
]

function Approach() {
  const rHead = useReveal()
  return (
    <section id="approach" style={{
      background:'var(--white)',
      padding:`clamp(80px,10vw,140px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MAX, margin:'0 auto' }}>
        <div ref={rHead} className="reveal" style={{ marginBottom:'64px' }}>
          <span className="sec-label">Our Approach</span>
          <h2 className="display" style={{ fontSize:'clamp(34px,4.2vw,60px)', color:'var(--ink)' }}>
            Execution without<br />
            <em style={{ color:'var(--amber)' }}>blind spots.</em>
          </h2>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap:'1px', background:'var(--border)', border:'1px solid var(--border)' }}>
          {STEPS.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.n} ref={r} className={`reveal d${i+1}`}
                style={{
                  padding:'48px 40px',
                  background:'var(--white)',
                  borderTop:'2px solid transparent',
                  transition:'border-color .4s, box-shadow .4s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor='var(--amber)'; e.currentTarget.style.boxShadow='0 4px 24px rgba(200,121,10,.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor='transparent'; e.currentTarget.style.boxShadow='none'; }}
              >
                <div style={{
                  fontFamily:'var(--serif)', fontStyle:'italic',
                  fontSize:'48px', fontWeight:300,
                  color:'var(--amber-bd)', lineHeight:1, marginBottom:'20px',
                }}>
                  {s.n}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.5vw,22px)',
                  color:'var(--ink)', marginBottom:'12px', lineHeight:1.3,
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily:'var(--sans)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'var(--mid)', margin:0,
                }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Sectors — sand
───────────────────────────────────────── */
function Sectors() {
  const rHead = useReveal()
  const sectors = [
    'Commercial Construction','Self Storage Development','Capital Projects',
    'Healthcare Facilities','Institutional & Education','Mixed-Use Development',
    'Industrial & Logistics',"Owner's Representation",'Investment Due Diligence','Ground-Up Development',
  ]
  return (
    <section style={{ background:'var(--sand)', padding:`clamp(80px,10vw,120px) ${PAD}` }}>
      <div style={{ maxWidth:MAX, margin:'0 auto' }}>
        <div ref={rHead} className="reveal" style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'48px', flexWrap:'wrap', gap:'24px' }}>
          <div>
            <span className="sec-label">Sectors</span>
            <h2 className="display" style={{ fontSize:'clamp(32px,3.8vw,52px)', color:'var(--ink)', margin:0 }}>
              Who we serve.
            </h2>
          </div>
          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'14px', lineHeight:1.9, color:'var(--mid)', maxWidth:'360px', margin:0 }}>
            Provara works with owners, developers, GCs, subcontractors,
            and institutional investors across complex project types.
          </p>
        </div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'2px' }}>
          {sectors.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s} ref={r} className={`reveal d${(i%5)+1}`}
                style={{
                  padding:'14px 28px',
                  border:'1px solid var(--border)',
                  background:'var(--white)',
                  fontFamily:'var(--serif)', fontWeight:400,
                  fontSize:'clamp(14px,1.2vw,16px)',
                  color:'var(--mid)', letterSpacing:'.03em',
                  transition:'color .3s, border-color .3s, box-shadow .3s',
                  cursor:'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.color='var(--ink)'; e.currentTarget.style.borderColor='var(--amber-bd)'; e.currentTarget.style.boxShadow='0 4px 16px rgba(200,121,10,.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.color='var(--mid)'; e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.boxShadow='none'; }}
              >
                {s}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Leadership — white bg, real photo
───────────────────────────────────────── */
function Leadership() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="leadership" style={{
      background:'var(--white)',
      padding:`clamp(80px,10vw,140px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MAX, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1.1fr', gap:'clamp(48px,8vw,100px)', alignItems:'start' }} className="grid-2">

        {/* Portrait */}
        <div ref={r1} className="reveal">
          <div style={{
            position:'relative',
            maxWidth:'420px',
          }}>
            {/* Amber corner accent top-left */}
            <div style={{
              position:'absolute', top:'-10px', left:'-10px', zIndex:0,
              width:'80px', height:'80px',
              border:'2px solid var(--amber)',
              opacity:.3,
            }} />
            {/* Photo */}
            <img
              src={founderPhoto}
              alt="Mithul Yeldandi — Founder, Provara"
              style={{
                position:'relative', zIndex:1,
                width:'100%',
                aspectRatio:'4/5',
                objectFit:'cover',
                objectPosition:'center top',
                /* Elegant editorial treatment: slight desaturation, sharp contrast */
                filter:'saturate(0.75) contrast(1.05) brightness(1.0)',
                display:'block',
              }}
            />
            {/* Amber bottom-right corner */}
            <div style={{
              position:'absolute', bottom:'-10px', right:'-10px', zIndex:2,
              width:'80px', height:'80px',
              border:'2px solid var(--amber)',
              opacity:.3,
            }} />
            {/* Name plate */}
            <div style={{
              position:'absolute', bottom:'0', left:'0', right:'0', zIndex:3,
              background:'linear-gradient(to top, rgba(10,10,10,.85) 0%, transparent 100%)',
              padding:'48px 24px 20px',
            }}>
              <div style={{
                fontFamily:'var(--serif)', fontWeight:500,
                fontSize:'22px', color:'#fff',
                letterSpacing:'.02em',
              }}>
                Mithul Yeldandi
              </div>
              <div style={{
                fontFamily:'var(--sans)', fontWeight:400,
                fontSize:'10px', letterSpacing:'.18em', textTransform:'uppercase',
                color:'var(--amber)', marginTop:'4px',
              }}>
                Founder & Principal · PMP · CCM
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div ref={r2} className="reveal d2">
          <span className="sec-label">Leadership</span>
          <h2 className="display" style={{ fontSize:'clamp(30px,3.2vw,46px)', color:'var(--ink)', marginBottom:'6px' }}>
            Mithul Yeldandi
          </h2>
          <div style={{
            fontFamily:'var(--serif)', fontStyle:'italic',
            fontSize:'17px', color:'var(--amber)',
            letterSpacing:'.04em', marginBottom:'32px',
          }}>
            Founder & Principal · Owner's Representative
          </div>

          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'15px', lineHeight:2, color:'var(--mid)', marginBottom:'20px' }}>
            Mithul Yeldandi founded Provara with a clear conviction: owners
            deserve the same caliber of strategic construction leadership
            that major institutions take for granted. Drawing on a career
            built at the intersection of owner representation, capital project
            delivery, and construction management, he brings a practitioner's
            depth to every engagement.
          </p>
          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'15px', lineHeight:2, color:'var(--mid)', marginBottom:'20px' }}>
            His experience spans director-level facilities and construction
            leadership for complex real estate portfolios, project management
            for one of the nation's top-ranked ENR general contractors, and
            graduate-level academic work in construction management at the
            University of Texas at Arlington.
          </p>
          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'15px', lineHeight:2, color:'var(--mid)', marginBottom:'40px' }}>
            Beyond client work, Mithul serves as Program Chair for the CMAA
            South Central Texas Chapter — supporting the professional
            development of construction managers across the region — and as
            a Program Evaluator for ABET, where he assesses engineering and
            technology programs against rigorous national standards.
          </p>

          {/* Timeline rows */}
          <div style={{ display:'flex', flexDirection:'column' }}>
            {[
              { label:'Foundation',    detail:'Owner-side construction leadership · Capital program delivery' },
              { label:'Credentials',   detail:'PMP · CCM · Master of Construction Management' },
              { label:'Scheduling',    detail:'CPM · Primavera P6 · Delay Analysis · Claims Support' },
              { label:'Industry',      detail:'Program Chair, CMAA South/Central Texas · ABET Evaluator' },
              { label:'Sectors',       detail:'Commercial · Self Storage · Healthcare · Facilities' },
              { label:'Reach',         detail:'Multi-state project leadership · San Antonio, TX base' },
            ].map((m, i) => (
              <div key={m.label} style={{
                display:'flex', gap:'20px',
                padding:'12px 0',
                borderTop: i===0 ? '1px solid var(--border)' : 'none',
                borderBottom:'1px solid var(--border)',
              }}>
                <div style={{
                  fontFamily:'var(--sans)', fontWeight:500,
                  fontSize:'9px', letterSpacing:'.18em', textTransform:'uppercase',
                  color:'var(--amber)', minWidth:'80px', paddingTop:'2px', flexShrink:0,
                }}>
                  {m.label}
                </div>
                <div style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'13px', color:'var(--mid)' }}>
                  {m.detail}
                </div>
              </div>
            ))}
          </div>

          <blockquote style={{
            marginTop:'36px',
            padding:'20px 0 20px 20px',
            borderLeft:'2px solid var(--amber)',
            background:'var(--amber-bg)',
            paddingRight:'20px',
          }}>
            <p style={{
              fontFamily:'var(--serif)', fontStyle:'italic',
              fontWeight:400, fontSize:'18px',
              lineHeight:1.75, color:'var(--charcoal)', margin:0,
            }}>
              "Projects fail in the gaps between responsibility and accountability.
              We close those gaps."
            </p>
            <div style={{
              fontFamily:'var(--sans)', fontWeight:400,
              fontSize:'11px', letterSpacing:'.12em', textTransform:'uppercase',
              color:'var(--muted)', marginTop:'12px',
            }}>
              — Mithul Yeldandi, Founder
            </div>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Insights — sand
───────────────────────────────────────── */
const INSIGHTS = [
  { tag:'Scheduling',     title:'Why Most Construction Schedules Fail Before They Start',    excerpt:"The baseline schedule is the most important document on a construction project — and the most commonly misused. What owners should demand from day one." },
  { tag:'Owner Advisory', title:'Why Most Owners Lose Control Before Construction Starts',   excerpt:"The decisions made in pre-development determine 80% of project outcomes. Most owners discover this only when change orders begin to arrive." },
  { tag:'Risk Management',title:'The Gap Between Contract and Execution',                    excerpt:"A well-written contract does not guarantee a well-managed project. Understanding where accountability actually lives is the real work." },
]

function Insights() {
  const rHead = useReveal()
  return (
    <section style={{ background:'var(--sand)', padding:`clamp(80px,10vw,140px) ${PAD}` }}>
      <div style={{ maxWidth:MAX, margin:'0 auto' }}>
        <div ref={rHead} className="reveal" style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'64px', flexWrap:'wrap', gap:'24px' }}>
          <div>
            <span className="sec-label">Insights</span>
            <h2 className="display" style={{ fontSize:'clamp(32px,3.8vw,52px)', color:'var(--ink)', margin:0 }}>
              Thinking out loud.
            </h2>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px,1fr))', gap:'1px', background:'var(--border)', border:'1px solid var(--border)' }}>
          {INSIGHTS.map((ins, i) => {
            const r = useReveal()
            return (
              <div key={ins.title} ref={r} className={`reveal d${i+1}`}
                style={{
                  padding:'44px 40px',
                  background:'var(--white)',
                  borderTop:'2px solid transparent',
                  transition:'border-color .35s, box-shadow .35s',
                  cursor:'pointer',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor='var(--amber)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(200,121,10,.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor='transparent'; e.currentTarget.style.boxShadow='none'; }}
              >
                <div style={{
                  display:'inline-block', padding:'4px 10px',
                  border:'1px solid var(--amber-bd)', background:'var(--amber-bg)',
                  fontFamily:'var(--sans)', fontWeight:500,
                  fontSize:'9px', letterSpacing:'.2em', textTransform:'uppercase',
                  color:'var(--amber)', marginBottom:'20px',
                }}>
                  {ins.tag}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.5vw,22px)',
                  color:'var(--ink)', lineHeight:1.35, marginBottom:'12px',
                }}>
                  {ins.title}
                </h3>
                <p style={{
                  fontFamily:'var(--sans)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'var(--mid)', margin:'0 0 28px',
                }}>
                  {ins.excerpt}
                </p>
                <div style={{
                  fontFamily:'var(--sans)', fontWeight:500,
                  fontSize:'10px', letterSpacing:'.16em', textTransform:'uppercase',
                  color:'var(--amber)',
                }}>
                  Read Article →
                </div>
              </div>
            )
          })}
        </div>

        <p style={{
          fontFamily:'var(--sans)', fontWeight:300,
          fontSize:'11px', color:'var(--muted)',
          marginTop:'16px', fontStyle:'italic',
        }}>
          Placeholder articles — replace with published content before launch.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Contact — dark for contrast + impact
───────────────────────────────────────── */
function Contact() {
  const r1 = useReveal(), r2 = useReveal()
  const [form, setForm] = useState({ name:'', company:'', service:'', message:'' })
  const [sent, setSent] = useState(false)

  const submit = e => {
    e.preventDefault()
    const sub  = encodeURIComponent(`Provara Inquiry — ${form.name}${form.company ? ' · '+form.company : ''}`)
    const body = encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nService Interest: ${form.service}\n\n${form.message}`)
    window.open(`mailto:info@provarausa.com?subject=${sub}&body=${body}`)
    setSent(true)
  }

  const fi = {
    width:'100%', background:'rgba(255,255,255,.06)',
    border:'1px solid rgba(255,255,255,.1)',
    padding:'13px 16px',
    fontFamily:'var(--sans)', fontWeight:300,
    fontSize:'14px', color:'#fff',
    outline:'none', transition:'border-color .3s',
  }
  const lbl = {
    fontFamily:'var(--sans)', fontWeight:400,
    fontSize:'9px', letterSpacing:'.2em',
    textTransform:'uppercase', color:'rgba(255,255,255,.4)',
    display:'block', marginBottom:'7px',
  }

  return (
    <section id="contact" style={{ background:'var(--dark)', padding:`clamp(80px,10vw,140px) ${PAD}` }}>
      <div style={{ maxWidth:MAX, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(48px,8vw,100px)', alignItems:'start' }} className="grid-2">

        <div ref={r1} className="reveal">
          <span className="sec-label">Contact</span>
          <h2 className="display" style={{ fontSize:'clamp(36px,4.5vw,64px)', color:'#fff', marginBottom:'24px' }}>
            Bring control<br />back to the<br />
            <em style={{ color:'var(--amber)' }}>project.</em>
          </h2>
          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'15px', lineHeight:2, color:'rgba(255,255,255,.45)', marginBottom:'48px' }}>
            Tell us about your project. We respond within one business day
            with an honest assessment of where we can add value.
          </p>

          <div style={{ marginBottom:'32px' }}>
            <div style={{ fontFamily:'var(--sans)', fontWeight:500, fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--amber)', marginBottom:'8px' }}>
              Email
            </div>
            <a href="mailto:info@provarausa.com"
              style={{ fontFamily:'var(--serif)', fontWeight:400, fontSize:'19px', color:'rgba(255,255,255,.8)', textDecoration:'none', transition:'color .3s' }}
              onMouseEnter={e => e.currentTarget.style.color='var(--amber)'}
              onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,.8)'}
            >
              info@provarausa.com
            </a>
          </div>

          {/* VA + taglines */}
          <div style={{ marginTop:'40px', padding:'24px', border:'1px solid rgba(200,121,10,.2)', background:'rgba(200,121,10,.06)', display:'flex', flexDirection:'column', gap:'16px' }}>
            <img src={logoMono} alt="VA"
              style={{ height:'36px', width:'auto', objectFit:'contain', objectPosition:'left', mixBlendMode:'screen', opacity:.8 }} />
            <div style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:'17px', color:'rgba(255,255,255,.7)', lineHeight:1.7 }}>
              Vision Aligned.<br />
              <span style={{ color:'var(--amber)' }}>Value Assured.</span>
            </div>
          </div>
        </div>

        <div ref={r2} className="reveal d2">
          {sent ? (
            <div style={{ padding:'52px 40px', textAlign:'center', border:'1px solid rgba(200,121,10,.25)', background:'rgba(200,121,10,.06)' }}>
              <img src={logoMono} alt="" style={{ height:'44px', objectFit:'contain', mixBlendMode:'screen', marginBottom:'20px', display:'inline-block' }} />
              <h3 style={{ fontFamily:'var(--serif)', fontWeight:400, fontSize:'28px', color:'#fff', marginBottom:'10px' }}>Email draft ready.</h3>
              <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'14px', color:'rgba(255,255,255,.4)', marginBottom:'24px' }}>
                Your email client has opened. Send when ready — we respond within one business day.
              </p>
              <button onClick={() => setSent(false)} style={{ ...fi, width:'auto', padding:'10px 24px', cursor:'pointer' }}>
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
                <div>
                  <label style={lbl}>Name *</label>
                  <input required type="text" placeholder="Jane Smith"
                    value={form.name} onChange={e => setForm({...form, name:e.target.value})}
                    style={fi}
                    onFocus={e => e.target.style.borderColor='var(--amber)'}
                    onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                  />
                </div>
                <div>
                  <label style={lbl}>Company</label>
                  <input type="text" placeholder="Organization"
                    value={form.company} onChange={e => setForm({...form, company:e.target.value})}
                    style={fi}
                    onFocus={e => e.target.style.borderColor='var(--amber)'}
                    onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                  />
                </div>
              </div>

              <div>
                <label style={lbl}>Service Interest</label>
                <select value={form.service} onChange={e => setForm({...form, service:e.target.value})}
                  style={{ ...fi, appearance:'none', cursor:'pointer' }}
                  onFocus={e => e.target.style.borderColor='var(--amber)'}
                  onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                >
                  <option value="">Select a service...</option>
                  <option>CPM Scheduling</option>
                  <option>Owner&apos;s Representation</option>
                  <option>Construction Management</option>
                  <option>Capital Project Advisory</option>
                  <option>Development Consulting</option>
                  <option>Due Diligence &amp; Risk Oversight</option>
                  <option>Program Management</option>
                  <option>Delay Analysis &amp; Claims</option>
                  <option>Other / Multiple</option>
                </select>
              </div>

              <div>
                <label style={lbl}>Project Description *</label>
                <textarea required rows={6}
                  placeholder="Tell us about your project, timeline, and where you need support..."
                  value={form.message} onChange={e => setForm({...form, message:e.target.value})}
                  style={{ ...fi, resize:'vertical', minHeight:'140px' }}
                  onFocus={e => e.target.style.borderColor='var(--amber)'}
                  onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                />
              </div>

              <button type="submit" className="btn-solid"
                style={{ width:'100%', justifyContent:'center', fontSize:'11px', padding:'16px 36px' }}>
                Send Inquiry →
              </button>
              <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'11px', color:'rgba(255,255,255,.25)', textAlign:'center' }}>
                Opens your email client · We respond within one business day
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Footer — dark
───────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      background:'var(--dark2)',
      borderTop:'1px solid rgba(255,255,255,.06)',
      padding:`clamp(48px,6vw,80px) ${PAD} 40px`,
    }}>
      <div style={{ maxWidth:MAX, margin:'0 auto' }}>

        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'48px', marginBottom:'56px' }}>

          {/* Brand */}
          <div>
            <img src={logoFull} alt="Provara"
              style={{ height:'26px', width:'auto', objectFit:'contain', marginBottom:'14px', display:'block', mixBlendMode:'screen' }} />
            <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:'14px', color:'rgba(255,255,255,.35)', maxWidth:'200px', lineHeight:1.7 }}>
              Vision Aligned.<br />Value Assured.
            </p>
            <div style={{ marginTop:'20px', fontFamily:'var(--sans)', fontWeight:300, fontSize:'12px', color:'rgba(255,255,255,.25)', lineHeight:1.7 }}>
              San Antonio, Texas<br />
              info@provarausa.com
            </div>
          </div>

          {/* Link columns */}
          <div style={{ display:'flex', gap:'clamp(36px,5vw,72px)', flexWrap:'wrap' }}>
            {[
              { head:'Company',  items:[['About','#about'],['Leadership','#leadership'],['Our Approach','#approach'],['Insights','#']] },
              { head:'Services', items:[['CPM Scheduling','#scheduling'],["Owner's Rep",'#services'],['Construction Mgmt','#services'],['Capital Advisory','#services'],['Due Diligence','#services']] },
              { head:'Connect',  items:[['info@provarausa.com','mailto:info@provarausa.com'],['LinkedIn →','https://www.linkedin.com/in/yeldandi/'],['Schedule a Call','#contact']] },
            ].map(col => (
              <div key={col.head}>
                <div style={{ fontFamily:'var(--sans)', fontWeight:500, fontSize:'9px', letterSpacing:'.25em', textTransform:'uppercase', color:'var(--amber)', marginBottom:'16px' }}>
                  {col.head}
                </div>
                {col.items.map(([lbl, href]) => (
                  <a key={lbl} href={href}
                    style={{ display:'block', fontFamily:'var(--sans)', fontWeight:300, fontSize:'13px', color:'rgba(255,255,255,.35)', textDecoration:'none', marginBottom:'10px', transition:'color .3s' }}
                    onMouseEnter={e => e.currentTarget.style.color='rgba(255,255,255,.8)'}
                    onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,.35)'}
                    {...(href.startsWith('http') ? { target:'_blank', rel:'noopener noreferrer' } : {})}
                  >
                    {lbl}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop:'1px solid rgba(255,255,255,.06)', paddingTop:'24px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'16px' }}>
          <p style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:'11px', color:'rgba(255,255,255,.2)', margin:0 }}>
            © {new Date().getFullYear()} Provara. All rights reserved.
          </p>
          <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
            <img src={logoMono} alt="VA"
              style={{ height:'14px', objectFit:'contain', mixBlendMode:'screen', opacity:.4 }} />
            <span style={{ fontFamily:'var(--sans)', fontWeight:400, fontSize:'9px', letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(255,255,255,.2)' }}>
              Vision Aligned · Value Assured
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────
   App root
───────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TaglineRibbon />
      <About />
      <Services />
      <Scheduling />
      <Approach />
      <Sectors />
      <Leadership />
      <Insights />
      <Contact />
      <Footer />
      <style>{`
        select option { background: #1a1a1a; color: #e2ddd8; }
      `}</style>
    </>
  )
}
