import { useState } from 'react'
import './App.css'

const examples = [
  {
    label: 'MOSTLY TRUE',
    tone: 'true',
    post: 'Free coffee at participating cafes this Friday with the app.',
    note: 'The offer exists, but availability and locations are limited. Check the official terms before you go.'
  },
  {
    label: 'EXAGGERATED',
    tone: 'warn',
    post: 'Earn $500 every day from home with this one simple trick.',
    note: 'The underlying tactic may be real, but the earnings claim leaves out time, skill, and consistency.'
  },
  {
    label: 'LIKELY SCAM',
    tone: 'danger',
    post: 'Send a $20 processing fee to unlock your guaranteed grant today.',
    note: 'Upfront payment plus guaranteed returns are strong red flags. Do not send money or personal details.'
  }
]

function App() {
  const [post, setPost] = useState('')
  const [checked, setChecked] = useState(false)
  const [activeExample, setActiveExample] = useState(0)

  const runCheck = () => {
    if (post.trim()) setChecked(true)
  }

  return (
    <main className="site-shell">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Tiny AI Verifier home">
          <span className="brand-mark">+</span>
          <span>TINY<span className="brand-muted">/AI</span></span>
        </a>
        <div className="nav-meta"><span className="status-dot" />AGENT ONLINE <span className="nav-divider">//</span> v1.0</div>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow"><span className="eyebrow-line" />INTERNET CLAIMS, UNDER THE MICROSCOPE</div>
        <h1>Does that deal<br />actually check out<span className="cursor">_</span></h1>
        <p className="hero-copy">Tiny AI Verifier is an AI agent that pressure-tests freebie and money-making posts before you spend your time, money, or trust.</p>
        <div className="hero-actions">
           <a className="button button-primary" href="https://asi1.ai/ai/agent1qtun57acu02h34vyy2szwhy20wf8mhrf9j740ttj7sj6na5fv5sv6alvtxv" target="_blank" rel="noreferrer">VERIFY A CLAIM <span>↗</span></a>
          <a className="text-link" href="#how-it-works">SEE HOW IT WORKS <span>↓</span></a>
        </div>
        <div className="hero-stamp">[ BUILT FOR SKEPTICS ]</div>
      </section>

      <section className="process-section" id="how-it-works">
        <div className="section-kicker">01 / THE PROCESS</div>
        <div className="section-heading-row"><h2>Three moves.<br /><em>One clearer answer.</em></h2><p className="section-intro">No doom-scrolling. No guesswork. Give the agent a claim and it will follow the trail.</p></div>
        <div className="steps">
          <article className="step"><div className="step-number">01</div><div><h3>PASTE A POST</h3><p>Drop in the caption, offer, or income claim that made you stop scrolling.</p></div><span className="step-arrow">↘</span></article>
          <article className="step"><div className="step-number">02</div><div><h3>FETCH EVIDENCE</h3><p>The agent checks the language, source signals, and details hiding between the lines.</p></div><span className="step-arrow">↘</span></article>
          <article className="step"><div className="step-number">03</div><div><h3>GET A VERDICT</h3><p>Receive a plain-language read: what holds up, what is stretched, and what to avoid.</p></div><span className="step-arrow">✓</span></article>
        </div>
      </section>

      <section className="checker-section" aria-labelledby="checker-title">
        <div className="checker-copy"><div className="section-kicker">02 / TRY THE INTERFACE</div><h2 id="checker-title">Put a claim<br /><em>on the record.</em></h2><p>Paste a sample below to preview the handoff. For a full evidence check, open Tiny AI Verifier.</p></div>
        <div className="checker-panel">
          <div className="panel-top"><span>CLAIM_INPUT.TXT</span><span>READY</span></div>
          <label htmlFor="claim">YOUR CLAIM</label>
          <textarea id="claim" value={post} onChange={(e) => { setPost(e.target.value); setChecked(false) }} placeholder="Paste a freebie or money-making post here..." rows="6" />
          <button className="button button-primary check-button" onClick={runCheck} disabled={!post.trim()}>{checked ? 'CLAIM LOGGED ✓' : 'RUN A QUICK CHECK ↗'}</button>
           {checked && <div className="quick-result" role="status"><span className="result-label">PREVIEW</span><p>Good instinct. Send this claim to the full verifier for sourced evidence and a final verdict.</p><a href="https://asi1.ai/ai/agent1qtun57acu02h34vyy2szwhy20wf8mhrf9j740ttj7sj6na5fv5sv6alvtxv" target="_blank" rel="noreferrer">OPEN VERIFIER ↗</a></div>}
        </div>
      </section>

      <section className="verdict-section" id="verdicts">
        <div className="section-kicker">03 / SAMPLE READS</div>
        <div className="section-heading-row"><h2>Read the<br /><em>red flags.</em></h2><p className="section-intro">A verdict is not a vibe. It is a useful starting point for making your next move.</p></div>
        <div className="verdict-list">
          {examples.map((example, index) => <button className={`verdict ${example.tone} ${activeExample === index ? 'selected' : ''}`} key={example.label} onClick={() => setActiveExample(index)} aria-pressed={activeExample === index}>
            <div className="verdict-main"><span className="verdict-label">{example.label}</span><p>“{example.post}”</p></div><span className="verdict-toggle">{activeExample === index ? '−' : '+'}</span>
            {activeExample === index && <div className="verdict-note"><span>EVIDENCE NOTE</span><p>{example.note}</p></div>}
          </button>)}
        </div>
      </section>

       <footer className="footer"><div><span className="brand-mark">+</span> TINY AI VERIFIER</div><p>Less hype. More signal.</p><a className="button button-primary" href="https://asi1.ai/ai/agent1qtun57acu02h34vyy2szwhy20wf8mhrf9j740ttj7sj6na5fv5sv6alvtxv" target="_blank" rel="noreferrer">CHECK A POST ↗</a></footer>
    </main>
  )
}

export default App
