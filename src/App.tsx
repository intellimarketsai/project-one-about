import { useState, type CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Building2, Check,
  ChevronDown, CircleDot, Code2, Compass, Database, Fingerprint,
  Layers3, LockKeyhole, Menu, Network, Orbit, Play, Radio, ScanEye,
  ShieldCheck, Sparkles, Target, Workflow, X
} from 'lucide-react'

const departments = [
  { id:'strategy', name:'Strategy & leadership', role:'CEO / Strategy AI', icon:Compass, color:'#9d8cff', desc:'Translates the founder’s direction into priorities, plans and measurable objectives.', tasks:['Turn approved goals into operating plans','Coordinate department priorities','Surface risks and decision points'], output:'A coordinated operating plan' },
  { id:'growth', name:'Growth & revenue', role:'CRO / Sales AI', icon:Target, color:'#63d7bd', desc:'Researches markets, qualifies opportunities and prepares thoughtful proposals for human-authorised outreach.', tasks:['Map potential customers and markets','Prepare proposals and follow-ups','Track pipeline health and outcomes'], output:'Qualified opportunities and proposals' },
  { id:'finance', name:'Finance & operations', role:'CFO / Operations AI', icon:Building2, color:'#f2bd76', desc:'Supports budgeting, resource visibility, operational planning and financial reporting—with controls around consequential actions.', tasks:['Prepare budgets and forecasts','Monitor approved spending limits','Report operational performance'], output:'Clear financial and operating visibility' },
  { id:'brand', name:'Brand & communications', role:'CMO / Marketing AI', icon:Sparkles, color:'#f18db6', desc:'Builds consistent communication, content and campaigns aligned with the organisation’s strategy.', tasks:['Develop messaging and content plans','Prepare campaigns for review','Measure engagement and learnings'], output:'Consistent, reviewable communications' },
  { id:'people', name:'People & culture', role:'People / HR AI', icon:Fingerprint, color:'#84b9ff', desc:'Coordinates role knowledge, onboarding material, internal documentation and team workflows.', tasks:['Maintain role and process documentation','Coordinate onboarding workflows','Support policy and knowledge discovery'], output:'Organised people operations' },
  { id:'product', name:'Engineering & product', role:'CTO / Developer AI', icon:Code2, color:'#a7d987', desc:'Plans and builds software, tests changes and documents technical decisions within defined permissions.', tasks:['Break work into technical tasks','Build and test approved changes','Document releases and known limitations'], output:'Verified product increments' },
  { id:'quality', name:'Quality & risk', role:'QA / Risk AI', icon:ShieldCheck, color:'#e6a0ff', desc:'Checks work against requirements, flags uncertainty and routes sensitive decisions for human review.', tasks:['Validate deliverables against criteria','Identify errors and policy risks','Escalate exceptions for review'], output:'Evidence-backed quality checks' },
  { id:'research', name:'Research & intelligence', role:'Research AI', icon:ScanEye, color:'#7ed9ef', desc:'Collects and synthesises relevant information to help every department make better-informed decisions.', tasks:['Research markets and competitors','Summarise source-backed findings','Maintain reusable knowledge briefs'], output:'Shared research and insights' },
]

const workflow = [
  { title:'Discover', tag:'Research AI', desc:'Identify a possible customer need or market opportunity. Gather evidence, sources and context before making a recommendation.', icon:ScanEye, detail:'The research function creates a concise opportunity brief: what the need is, who may have it, what evidence supports it and what remains uncertain.' },
  { title:'Evaluate', tag:'Strategy AI', desc:'Assess strategic fit, feasibility, risk and likely effort. The system recommends whether the opportunity deserves attention.', icon:Compass, detail:'The strategy function compares the opportunity with approved goals, capacity and constraints. High-impact decisions are brought to the human founder.' },
  { title:'Prepare', tag:'Growth + Finance AI', desc:'Draft a proposal, estimate resources and prepare a delivery plan. No external commitment is made automatically.', icon:Layers3, detail:'Commercial, financial and delivery perspectives are assembled into one reviewable proposal with assumptions clearly identified.' },
  { title:'Approve', tag:'Human founder', desc:'The founder reviews the proposal and authorises or rejects consequential actions, commitments and spending.', icon:Fingerprint, detail:'Human authority is an explicit design principle. Approval boundaries, permissions and audit trails must be defined before real-world execution.' },
  { title:'Execute', tag:'Specialist AI teams', desc:'Approved work is divided into tasks, assigned to specialist agents and coordinated against milestones.', icon:Workflow, detail:'Agents work within scoped permissions, share relevant context and report progress. Exceptions and blockers are escalated rather than hidden.' },
  { title:'Verify & learn', tag:'Quality AI + Brain', desc:'Check the deliverable, record what happened and update the shared knowledge base for future work.', icon:ShieldCheck, detail:'Quality checks produce evidence and limitations, not just a confidence score. Lessons become reusable organisational knowledge.' },
]

function App() {
  const [activeDept, setActiveDept] = useState('strategy')
  const [activeStep, setActiveStep] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const selected = departments.find(d => d.id === activeDept) ?? departments[0]
  const SelectedIcon = selected.icon
  const StepIcon = workflow[activeStep].icon

  const goTo = (id:string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth' })
  }

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#top" aria-label="PROJECT ONE home"><span className="brand-mark"><Orbit size={19}/></span><span>PROJECT <b>ONE</b></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <button onClick={() => goTo('vision')}>The vision</button><button onClick={() => goTo('architecture')}>Architecture</button><button onClick={() => goTo('workflow')}>How it works</button><button onClick={() => goTo('roadmap')}>Roadmap</button>
        <button className="nav-cta" onClick={() => goTo('connect')}>Start a conversation <ArrowUpRight size={15}/></button>
      </nav>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> AN EXPLORATION IN AI-NATIVE ORGANISATIONS</div>
          <h1>One human.<br/><span>An entire</span><br/><em>AI enterprise.</em></h1>
          <p className="hero-lede">What if a company’s day-to-day work could be carried out by coordinated AI systems—with one human founder setting direction, holding ownership and retaining ultimate authority?</p>
          <div className="hero-actions"><button className="button-primary" onClick={() => goTo('vision')}>Explore the vision <ArrowDown size={16}/></button><button className="button-quiet" onClick={() => goTo('architecture')}><span className="play-icon"><Play size={12} fill="currentColor"/></span> Explore the system</button></div>
          <div className="hero-footnote"><span className="mono">PROJECT / 001</span><span className="foot-line"/><span>A long-term vision, being built step by step.</span></div>
        </div>
        <div className="hero-visual" aria-label="Abstract visualisation of a central intelligence connected to specialist AI teams">
          <div className="visual-grid"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="orbit-node node-top"><ScanEye/><span>RESEARCH</span></div><div className="orbit-node node-right"><Target/><span>GROWTH</span></div><div className="orbit-node node-bottom"><Code2/><span>BUILD</span></div><div className="orbit-node node-left"><ShieldCheck/><span>VERIFY</span></div>
          <motion.div className="core-glow" animate={{ scale:[1,1.07,1], opacity:[.7,1,.7] }} transition={{ duration:4, repeat:Infinity, ease:'easeInOut' }}/>
          <motion.div className="core" animate={{ rotate:360 }} transition={{ duration:55, repeat:Infinity, ease:'linear' }}><div className="core-inner"><BrainCircuit size={43}/></div></motion.div>
          <div className="visual-label"><span className="live-dot"/> CENTRAL INTELLIGENCE <b>CONCEPT</b></div>
          <div className="visual-caption">One shared foundation.<br/>Specialised intelligence around it.</div>
        </div>
        <div className="scroll-cue"><span/> SCROLL TO EXPLORE</div>
      </section>

      <section className="manifesto section-wrap" id="vision">
        <div className="section-kicker">01 / THE IDEA</div>
        <div className="manifesto-grid"><h2>Not AI <span>for</span><br/>a company.<br/><em>A company</em><br/>through AI.</h2><div className="manifesto-text"><p className="large-copy">PROJECT ONE explores a different way to organise work: a human-led enterprise where specialised AI systems form the operational workforce.</p><p>The human founder defines the mission, sets boundaries and remains accountable. AI teams handle research, planning, coordination and execution within clearly defined permissions—with human review where it matters.</p><div className="principle-row"><div><b>01</b><span>Human ownership<br/>& authority</span></div><div><b>02</b><span>Specialised AI<br/>teams</span></div><div><b>03</b><span>Shared organisational<br/>knowledge</span></div></div></div></div>
      </section>

      <section className="architecture section-wrap" id="architecture">
        <div className="section-heading"><div><div className="section-kicker">02 / THE ARCHITECTURE</div><h2>An organisation.<br/><em>Connected by intelligence.</em></h2></div><p className="section-intro">A conceptual model for how specialist AI functions could work together—coordinated by a central intelligence layer and governed by human authority.</p></div>
        <div className="architecture-panel">
          <div className="arch-top-label"><span className="mono">CONCEPTUAL SYSTEM MAP</span><span className="status-pill"><span/> PROPOSED ARCHITECTURE</span></div>
          <div className="human-node"><div className="node-icon human-icon"><Fingerprint size={20}/></div><div><b>Human founder</b><small>Mission · Ownership · Final authority</small></div><span className="authority-tag">HUMAN AUTHORITY</span></div>
          <div className="connector vertical"/><div className="brain-node"><div className="brain-symbol"><BrainCircuit size={25}/></div><div><b>Central AI Brain</b><small>Coordination · Context · Shared knowledge</small></div><span className="brain-tag">CORE INTELLIGENCE</span></div>
          <div className="connector vertical short"/><div className="branch-lines"><span/><span/><span/><span/><span/><span/><span/><span/></div>
          <div className="department-grid">{departments.map((d,i) => { const Icon=d.icon; return <button key={d.id} className={activeDept===d.id?'department-card active':'department-card'} onClick={() => setActiveDept(d.id)} style={{'--dept':d.color} as CSSProperties}><span className="dept-index">0{i+1}</span><Icon size={19}/><b>{d.name}</b><small>{d.role}</small><ArrowUpRight className="dept-arrow" size={14}/></button> })}</div>
          <div className="arch-hint"><CircleDot size={13}/> Select a department to explore its responsibilities</div>
          <AnimatePresence mode="wait"><motion.div key={selected.id} className="department-detail" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.2}}><div className="detail-icon" style={{color:selected.color,background:selected.color+'18'}}><SelectedIcon size={22}/></div><div className="detail-main"><div className="detail-overline">SELECTED FUNCTION / {selected.role}</div><h3>{selected.name}</h3><p>{selected.desc}</p><div className="task-list">{selected.tasks.map(t=><span key={t}><Check size={13}/>{t}</span>)}</div></div><div className="detail-output"><span>EXPECTED OUTPUT</span><b>{selected.output}</b></div></motion.div></AnimatePresence>
          <div className="shared-data"><Database size={17}/><div><b>Shared knowledge infrastructure</b><small>Agents access only the context needed for their work, subject to permissions and data controls.</small></div><span className="data-lines">···</span></div>
        </div>
        <p className="disclaimer"><LockKeyhole size={13}/> This is a proposed architecture, not a claim that these departments are already autonomous or operational.</p>
      </section>

      <section className="workflow-section" id="workflow"><div className="section-wrap">
        <div className="section-heading"><div><div className="section-kicker">03 / THE OPERATING MODEL</div><h2>From opportunity<br/><em>to outcome.</em></h2></div><p className="section-intro">Explore an illustrative workflow showing how work could move across specialist functions—with clear approval points and verification.</p></div>
        <div className="workflow-layout"><div className="step-list">{workflow.map((s,i)=>{const Icon=s.icon;return <button key={s.title} className={activeStep===i?'step-button selected':'step-button'} onClick={()=>setActiveStep(i)}><span className="step-number">0{i+1}</span><span className="step-icon"><Icon size={17}/></span><span className="step-label"><b>{s.title}</b><small>{s.tag}</small></span><ChevronDown size={15} className="step-chevron"/></button>})}</div><AnimatePresence mode="wait"><motion.div key={activeStep} className="workflow-detail" initial={{opacity:0,x:12}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-8}}><div className="workflow-detail-top"><span className="mono">PROCESS STAGE / 0{activeStep+1}</span><span className="stage-chip">{workflow[activeStep].tag}</span></div><div className="big-step-icon"><StepIcon size={30}/></div><h3>{workflow[activeStep].title}</h3><p className="workflow-desc">{workflow[activeStep].desc}</p><div className="workflow-note"><span>WHY THIS STAGE MATTERS</span><p>{workflow[activeStep].detail}</p></div><div className="workflow-controls"><button disabled={activeStep===0} onClick={()=>setActiveStep(s=>s-1)}>Previous</button><span>{activeStep+1} <i>/</i> {workflow.length}</span><button disabled={activeStep===workflow.length-1} onClick={()=>setActiveStep(s=>s+1)}>Next stage <ArrowRight size={14}/></button></div></motion.div></AnimatePresence></div>
        <div className="workflow-foot"><Radio size={15}/><span>Illustrative scenario only. Real-world actions would require tested systems, scoped permissions, monitoring and appropriate human approval.</span></div>
      </div></section>

      <section className="brain-section section-wrap"><div className="brain-card"><div className="brain-card-copy"><div className="section-kicker">04 / THE FOUNDATION</div><h2>One brain.<br/><em>Many capabilities.</em></h2><p>The central AI brain is intended to provide shared context and coordination—not to do every job itself. Specialist agents would retrieve the information relevant to their tasks, contribute results and keep organisational knowledge connected.</p><div className="brain-points"><span><Network size={16}/> Coordination layer</span><span><Database size={16}/> Shared knowledge</span><span><LockKeyhole size={16}/> Permission boundaries</span></div></div><div className="brain-graphic"><div className="brain-ring ring-one"/><div className="brain-ring ring-two"/><div className="brain-ring ring-three"/><div className="brain-center"><BrainCircuit size={52}/><span>CENTRAL<br/>BRAIN</span></div>{['RESEARCH','PLAN','ROUTE','LEARN'].map((x,i)=><div className={'brain-orbit-label label-'+i} key={x}>{x}</div>)}</div></div></section>

      <section className="now-section section-wrap"><div className="section-kicker">05 / WHERE IT STANDS</div><div className="now-grid"><div><h2>A vision with<br/><em>a first step.</em></h2><p className="section-intro">PROJECT ONE is a long-term ambition. The work begins by building and validating foundational components before expanding towards the wider operating model.</p></div><div className="status-stack"><div className="status-item"><span className="status-dot building"/><div><b>Central AI foundation</b><small>Initial development underway</small></div><span className="status-label">BUILDING</span></div><div className="status-item"><span className="status-dot planned"/><div><b>Multi-agent coordination</b><small>Architecture and validation ahead</small></div><span className="status-label">PLANNED</span></div><div className="status-item"><span className="status-dot vision"/><div><b>AI-operated enterprise</b><small>Long-term organisational vision</small></div><span className="status-label">VISION</span></div></div></div></section>

      <section className="roadmap-section" id="roadmap"><div className="section-wrap"><div className="section-kicker">06 / THE LONG VIEW</div><h2>Build the foundation.<br/><em>Prove each layer.</em></h2><div className="roadmap"><div className="roadmap-item"><span className="roadmap-no">01</span><div><span className="roadmap-status">CURRENT FOCUS</span><h3>Establish the core</h3><p>Develop the central AI foundation, define its boundaries and validate useful capabilities.</p></div></div><div className="roadmap-item"><span className="roadmap-no">02</span><div><span className="roadmap-status">NEXT HORIZON</span><h3>Connect specialist agents</h3><p>Build focused agents, shared context, tool access and reliable coordination patterns.</p></div></div><div className="roadmap-item"><span className="roadmap-no">03</span><div><span className="roadmap-status">FUTURE DIRECTION</span><h3>Operate real workflows</h3><p>Test bounded business processes with permissions, monitoring, evaluation and human oversight.</p></div></div><div className="roadmap-item"><span className="roadmap-no">04</span><div><span className="roadmap-status">LONG-TERM VISION</span><h3>Evolve the AI enterprise</h3><p>Expand proven capabilities into a coordinated organisation that can take on increasingly complex work responsibly.</p></div></div></div></div></section>

      <section className="connect-section section-wrap" id="connect"><div className="connect-card"><div className="connect-orb"><Orbit size={38}/></div><div className="section-kicker">07 / OPEN TO CONVERSATION</div><h2>Big ideas need<br/><em>serious conversations.</em></h2><p>PROJECT ONE is at an early stage. If you work in AI research, agentic systems, enterprise architecture, or startup incubation, your perspective can help challenge and strengthen the idea.</p><div className="contact-actions"><a className="button-primary" href="mailto:info.tradiantq@gmail.com?subject=PROJECT%20ONE%20-%20Conversation">Email PROJECT ONE <ArrowUpRight size={16}/></a><a className="contact-secondary" href="https://wa.me/918084220533" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15}/></a></div><div className="contact-details"><a href="mailto:info.tradiantq@gmail.com">info.tradiantq@gmail.com</a><a href="tel:+918084220533">+91 8084220533</a></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#top"><span className="brand-mark"><Orbit size={17}/></span><span>PROJECT <b>ONE</b></span></a><span>One human. An entire AI enterprise.</span><div className="footer-contact"><a href="mailto:info.tradiantq@gmail.com">info.tradiantq@gmail.com</a><a href="https://wa.me/918084220533" target="_blank" rel="noreferrer">WhatsApp: +91 8084220533</a></div><span className="mono">A VISION IN PROGRESS · 2026</span></footer>
  </div>
}

export default App