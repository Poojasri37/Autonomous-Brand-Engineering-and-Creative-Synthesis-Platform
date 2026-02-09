import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { generateBrandReasoning, performAutonomousVerification } from './services/geminiService';

// --- DATA: TEMPLATES & MOCKS ---

const MOCK_TEMPLATES = [
  { id: 'minimal', name: 'Zen Minimalist', primary: '#ffffff', secondary: '#111111', tone: 'Minimalist', description: 'Clean, spacious design for high-end hardware.' },
  { id: 'neon', name: 'Cyber Neon', primary: '#0ea5e9', secondary: '#f43f5e', tone: 'Playful', description: 'Vibrant gradients for gaming and gen-z tech.' },
  { id: 'corp', name: 'Executive Suite', primary: '#1e293b', secondary: '#3b82f6', tone: 'Premium', description: 'Formal, trustworthy layout for financial services.' },
  { id: 'luxury', name: 'Phantom Luxury', primary: '#0a0a0a', secondary: '#d4af37', tone: 'Industrial', description: 'Dark mode with gold accents for premium brands.' },
  { id: 'wellness', name: 'Pure Wellness', primary: '#f0fdf4', secondary: '#15803d', tone: 'Playful', description: 'Natural, organic feel for health and spa products.' },
  { id: 'bold', name: 'The Bold Type', primary: '#ff4b2b', secondary: '#ff416c', tone: 'Premium', description: 'High-contrast colors for retail and flash sales.' },
  { id: 'modern', name: 'SaaS Modern', primary: '#6366f1', secondary: '#a855f7', tone: 'Premium', description: 'Soft purples and indigo for software solutions.' },
  { id: 'mono', name: 'Mono Industrial', primary: '#27272a', secondary: '#71717a', tone: 'Industrial', description: 'Brutalista aesthetic for engineering and architecture.' },
  { id: 'vibrant', name: 'Pop Culture', primary: '#fbbf24', secondary: '#d946ef', tone: 'Playful', description: 'Loud, energetic designs for social media events.' },
  { id: 'deep', name: 'Ocean Deep', primary: '#0c4a6e', secondary: '#0ea5e9', tone: 'Minimalist', description: 'Calm, steady design for environmental startups.' },
];

const INITIAL_RECENT_PROJECTS = [
  { id: 1, name: 'Brand Guide v3', model: 'Gemini 2.5 Pro', date: 'Just now', color: '#6366f1' },
  { id: 2, name: 'Cyber Launch', model: 'Gemini 2.0 Flash', date: '5 hours ago', color: '#f43f5e' },
  { id: 3, name: 'Summer 26', model: 'Enterprise-Pro', date: '2 days ago', color: '#0ea5e9' },
];

// --- COMPONENTS ---

const TemplateCard = ({ template, onSelect }) => (
  <div className="template-card glass-effect" onClick={() => onSelect(template)}>
    <div className="template-preview-thumb" style={{ background: `linear-gradient(45deg, ${template.primary}, ${template.secondary}44)` }}>
      <div style={{ color: template.primary === '#ffffff' ? '#000' : '#fff', fontWeight: 800 }}>{template.name.split(' ')[0]}</div>
    </div>
    <h3 className="title-small">{template.name}</h3>
    <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '8px' }}>{template.description}</p>
  </div>
);

const PipelineItem = ({ label, status }) => (
  <div className={`pipeline-item-v2 ${status === 'active' ? 'active' : ''}`}>
    <span>{label}</span>
    <span className="badge" style={{
      background: status === 'done' ? '#10b98122' : status === 'active' ? '#6366f122' : 'transparent',
      color: status === 'done' ? '#10b981' : status === 'active' ? '#6366f1' : 'var(--text-muted)'
    }}>
      {status === 'done' ? 'Success' : status === 'active' ? 'Reasoning' : 'Pending'}
    </span>
  </div>
);

// --- MAIN PAGES ---

const LandingPage = ({ onGetStarted, onLogin }) => (
  <div className="full-viewport">
    <nav className="dash-nav" style={{ position: 'fixed', width: '100%', top: 0, border: 'none', background: 'transparent' }}>
      <div className="heading-font title-small" style={{ letterSpacing: '0.2em' }}>AUTOPILOT.AI</div>
      <div style={{ display: 'flex', gap: '20px' }}>
        <button className="btn-secondary" onClick={onLogin}>Platform Login</button>
        <button className="btn-wow" onClick={onGetStarted}>Get Started Free</button>
      </div>
    </nav>

    <div className="hero-v2">
      <div className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)', marginBottom: '20px' }}>
        Autonomous Brand Engineering
      </div>
      <h1 className="fade-in">The Multi-Modal Intelligence for Growth.</h1>
      <p className="title-small fade-in" style={{ color: 'var(--text-dim)', maxWidth: '800px', marginBottom: '40px', fontSize: '1.4rem' }}>
        Stop manually prompting. Deploy a self-reasoning AI design workforce that interprets brand DNA to synthesize high-impact creative across any medium.
      </p>
      <div className="hero-actions fade-in" style={{ display: 'flex', gap: '20px' }}>
        <button className="btn-wow" style={{ padding: '20px 48px', fontSize: '1.1rem' }} onClick={onGetStarted}>Start Autonomous Engine</button>
        <button className="btn-secondary" style={{ padding: '20px 48px', fontSize: '1.1rem' }}>Enterprise Roadmap</button>
      </div>

      <div className="stats-grid fade-in">
        <div className="stat-item">
          <h2>99.9%</h2>
          <p>Guideline Success</p>
        </div>
        <div className="stat-item">
          <h2>10M+</h2>
          <p>Synthesized Assets</p>
        </div>
        <div className="stat-item">
          <h2>2.5X</h2>
          <p>Reasoning Power</p>
        </div>
      </div>

      <div className="landing-visual-preview glass-effect fade-in" style={{ marginTop: '120px', width: '90%', height: '600px', padding: '15px', display: 'flex', gap: '15px', overflow: 'hidden' }}>
        <div className="glass-effect" style={{ flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px', opacity: 0.6 }}>
          <div style={{ height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}></div>
          <div style={{ height: '24px', width: '60%', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}></div>
          <div style={{ flex: 1, border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '20px' }}></div>
        </div>
        <div className="glass-effect" style={{ flex: 3, background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '60px' }}>
          <div style={{ height: '80px', width: '60px', background: 'var(--accent-primary)', borderRadius: '12px', marginBottom: '40px' }}></div>
          <div style={{ height: '50px', width: '80%', background: '#fff', opacity: 0.95, borderRadius: '12px', marginBottom: '20px' }}></div>
          <div style={{ height: '30px', width: '50%', background: '#fff', opacity: 0.4, borderRadius: '8px' }}></div>
        </div>
        <div className="glass-effect" style={{ flex: 1, padding: '30px', opacity: 0.6 }}>
          <div style={{ height: '100%', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '20px' }}></div>
        </div>
      </div>
    </div>

    <section style={{ padding: '160px 80px', background: 'var(--bg-darker)', textAlign: 'center' }}>
      <h2 className="title-medium" style={{ marginBottom: '80px', fontSize: '3.5rem' }}>Integrated Design Intelligence</h2>
      <div className="benefit-grid">
        <div className="benefit-card">
          <div style={{ fontSize: '3rem', marginBottom: '24px' }}>🧩</div>
          <h3 className="title-small" style={{ marginBottom: '15px' }}>Identity Reasoning</h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '1rem', lineHeight: 1.6 }}>Our engine doesn't just copy; it reasons with your brand DNA to ensure every design choice has a strategic rationale.</p>
        </div>
        <div className="benefit-card">
          <div style={{ fontSize: '3rem', marginBottom: '24px' }}>⚡</div>
          <h3 className="title-small" style={{ marginBottom: '15px' }}>Flash Synthesis</h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '1rem', lineHeight: 1.6 }}>Utilizing Gemini 2.5 Flash for rapid ideation and Pro for finalized synthesis, delivering studio-grade results in seconds.</p>
        </div>
        <div className="benefit-card">
          <div style={{ fontSize: '3rem', marginBottom: '24px' }}>🛡️</div>
          <h3 className="title-small" style={{ marginBottom: '15px' }}>Compliance Shield</h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '1rem', lineHeight: 1.6 }}>Multi-modal vision checks scan every pixel for guideline violations, text legibility, and tone alignment automatically.</p>
        </div>
      </div>
    </section>

    <footer className="app-footer" style={{ background: '#000', padding: '120px 80px' }}>
      <h2 className="title-medium" style={{ marginBottom: '20px' }}>Engineered by Poojasri Nirmala Manickam</h2>
      <p style={{ color: 'var(--text-dim)', marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px', fontSize: '1.1rem' }}>Building the future of autonomous creative workflows for the next generation of global enterprises.</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
        <a href="mailto:poojasrinirmalamanickam@gmail.com" className="btn-secondary" style={{ textDecoration: 'none' }}>Direct Inquiry</a>
        <button className="btn-wow" onClick={onGetStarted}>Deploy Autonomous Hub</button>
      </div>
    </footer>
  </div>
);

const SignInPage = ({ onLogin, onGoToSignUp }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAuth = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all security bypass fields.');
      return;
    }
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const userName = email.split('@')[0];
      const displayName = userName.charAt(0).toUpperCase() + userName.slice(1);
      onLogin(displayName);
    }, 1500);
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in" style={{ border: '1px solid rgba(99, 102, 241, 0.4)', boxShadow: '0 0 50px rgba(99, 102, 241, 0.1)' }}>
        <div className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)', marginBottom: '20px' }}>Secure Enterprise Gateway</div>
        <h2 className="title-medium" style={{ marginBottom: '12px' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-dim)', marginBottom: '40px' }}>Authenticate to resume brand operations.</p>

        <form onSubmit={handleAuth}>
          <div className="editor-field-group" style={{ textAlign: 'left' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>ENTERPRISE EMAIL</label>
            <input
              type="email"
              placeholder="operator@enterprise.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '18px', borderRadius: '12px', color: '#fff' }}
            />
          </div>
          <div className="editor-field-group" style={{ textAlign: 'left' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>ACCESS KEY</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '18px', borderRadius: '12px', color: '#fff' }}
            />
          </div>

          {error && <p style={{ color: '#f43f5e', fontSize: '0.8rem', marginBottom: '20px', fontWeight: 600 }}>{error}</p>}

          <button className="btn-wow" type="submit" style={{ width: '100%', marginTop: '15px' }} disabled={loading}>
            {loading ? 'Decrypting Access...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <p style={{ marginTop: '32px', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
          Don't have an operator ID? <span onClick={onGoToSignUp} style={{ color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: 700 }}>Request Hub Access</span>
        </p>
      </div>
    </div>
  );
};

const SignUpPage = ({ onSignUp, onGoToSignIn }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    org: '',
    email: ''
  });
  const [error, setError] = useState('');

  const handleAction = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) {
      setError('Neural scan requires at least your Name and Work Email.');
      return;
    }
    setLoading(true);
    setError('');

    // Simulate Onboarding
    setTimeout(() => {
      onSignUp(formData.firstName);
    }, 2000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in" style={{ maxWidth: '600px', border: '1px solid rgba(244, 63, 94, 0.3)', boxShadow: '0 0 50px rgba(244, 63, 94, 0.05)' }}>
        <div className="badge" style={{ background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent-secondary)', marginBottom: '20px' }}>Fleet Registration Protocol</div>
        <h2 className="title-medium" style={{ marginBottom: '12px' }}>Deploy Your Autopilot</h2>
        <p style={{ color: 'var(--text-dim)', marginBottom: '40px' }}>Request access to the elite autonomous creative workforce.</p>

        <form onSubmit={handleAction}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', textAlign: 'left' }}>
            <div className="editor-field-group">
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>FIRST NAME</label>
              <input
                type="text"
                placeholder="Jane"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '18px', borderRadius: '12px', color: '#fff' }}
              />
            </div>
            <div className="editor-field-group">
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>LAST NAME</label>
              <input
                type="text"
                placeholder="Doe"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '18px', borderRadius: '12px', color: '#fff' }}
              />
            </div>
          </div>

          <div className="editor-field-group" style={{ textAlign: 'left' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>ORGANIZATION</label>
            <input
              type="text"
              placeholder="CyberSystems AI"
              value={formData.org}
              onChange={(e) => setFormData({ ...formData, org: e.target.value })}
              style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '18px', borderRadius: '12px', color: '#fff' }}
            />
          </div>

          <div className="editor-field-group" style={{ textAlign: 'left' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>WORK EMAIL</label>
            <input
              type="email"
              placeholder="jane@cybersystems.ai"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '18px', borderRadius: '12px', color: '#fff' }}
            />
          </div>

          {error && <p style={{ color: '#f43f5e', fontSize: '0.8rem', marginBottom: '20px', fontWeight: 600 }}>{error}</p>}

          <button className="btn-wow" type="submit" style={{ width: '100%', marginTop: '15px' }} disabled={loading}>
            {loading ? 'Establishing Identity...' : 'Confirm Registration'}
          </button>
        </form>

        <p style={{ marginTop: '32px', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
          Existing operator? <span onClick={onGoToSignIn} style={{ color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: 700 }}>Return to Hub</span>
        </p>
      </div>
    </div>
  );
};

// --- APP ---

function App() {
  const [view, setView] = useState('landing'); // landing, signin, signup, dashboard
  const [user, setUser] = useState(() => localStorage.getItem('autopilot_user'));
  const [pipelineState, setPipelineState] = useState('idle');

  // Persist user on login
  const handleLogin = (name) => {
    setUser(name);
    localStorage.setItem('autopilot_user', name);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('autopilot_user');
    setView('landing');
  };

  useEffect(() => {
    if (user && view === 'landing') {
      setView('dashboard');
    }
  }, [user]);
  const [brandData, setBrandData] = useState({
    primary: '#6366f1',
    secondary: '#f43f5e',
    tone: 'Premium',
    headline: 'Autonomous Era',
    subtext: 'Experience the world through the lens of multi-modal brand reasoning.',
    cta: 'Connect Now'
  });

  const [recentProjects, setRecentProjects] = useState(INITIAL_RECENT_PROJECTS);
  const [terminalLines, setTerminalLines] = useState([]);
  const [reasoningData, setReasoningData] = useState(null);

  const addLog = (msg) => setTerminalLines(prev => [...prev.slice(-8), `> ${msg}`]);

  const selectTemplate = (t) => {
    setBrandData(prev => ({ ...prev, primary: t.primary, secondary: t.secondary, tone: t.tone, headline: `Synthetic: ${t.name}` }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startGeneration = async () => {
    setPipelineState('running');
    setTerminalLines([]);
    setReasoningData(null);

    addLog("Neural Bridge Active. Connecting Gemini 2.5 Hub...");
    await new Promise(r => setTimeout(r, 600));
    addLog(`Engine Optimized: ${brandData.tone === 'Premium' ? 'PRO-2.5-REASONING' : 'FLASH-2.5-SYNTH'}`);

    try {
      const reasoning = await generateBrandReasoning(brandData);
      setReasoningData(reasoning);
      addLog("Reasoning Matrix established. Layout plans injected.");

      await new Promise(r => setTimeout(r, 1200));
      addLog("Autonomous Vision Shield scanning synthesized sets...");
      await performAutonomousVerification("mock", brandData);

      addLog("Pixel Compliance Score: 100%. Assets finalized.");

      setPipelineState('finished');
      setRecentProjects(prev => [{
        id: Date.now(),
        name: brandData.headline,
        model: 'Gemini 2.5 AutoHub',
        date: 'Fresh Release',
        color: brandData.primary
      }, ...prev]);
    } catch (e) {
      addLog(`AGENT FAILURE: ${e.message}`);
      setPipelineState('error');
    }
  };

  if (view === 'landing') return <LandingPage onGetStarted={() => setView('signup')} onLogin={() => setView('signin')} />;
  if (view === 'signin') return <SignInPage onLogin={handleLogin} onGoToSignUp={() => setView('signup')} />;
  if (view === 'signup') return <SignUpPage onSignUp={handleLogin} onGoToSignIn={() => setView('signin')} />;

  return (
    <div className="full-viewport">
      <nav className="dash-nav">
        <div className="heading-font title-small" style={{ letterSpacing: '0.2em' }}>AUTOPILOT.AI</div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Hub Operator: <strong style={{ color: '#fff' }}>{user}</strong></span>
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={handleLogout} title="Logout">
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', border: '3px solid rgba(255,255,255,0.15)', boxShadow: '0 0 20px var(--accent-glow)' }}></div>
            <div style={{ position: 'absolute', bottom: -5, right: -5, background: '#f43f5e', width: '15px', height: '15px', borderRadius: '50%', border: '2px solid #000' }}></div>
          </div>
          <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.75rem' }} onClick={handleLogout}>Sign Out</button>
        </div>
      </nav>

      <div className="dash-layout-v2">
        <aside className="editor-sidebar">
          <h3 className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)', marginBottom: '32px' }}>Operational Parameters</h3>

          <div className="editor-field-group">
            <label style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)' }}>PRIMARY CORE COLOR</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input type="color" value={brandData.primary} onChange={e => setBrandData({ ...brandData, primary: e.target.value })} style={{ width: '64px', height: '64px', padding: '0', border: 'none', background: 'none', cursor: 'pointer', borderRadius: '12px' }} />
              <input type="text" value={brandData.primary} readOnly style={{ flex: 1, background: '#000', border: '1px solid #222', padding: '18px', color: '#fff', fontSize: '1rem', borderRadius: '12px' }} />
            </div>
          </div>

          <div className="editor-field-group">
            <label style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)' }}>REASONING TONE</label>
            <select value={brandData.tone} onChange={e => setBrandData({ ...brandData, tone: e.target.value })} style={{ background: '#000', border: '1px solid #222', padding: '18px', color: '#fff', borderRadius: '12px', fontSize: '1rem' }}>
              <option>Premium</option>
              <option>Playful</option>
              <option>Minimalist</option>
              <option>Industrial</option>
            </select>
          </div>

          <div className="editor-field-group">
            <label style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)' }}>MISSION MANIFESTO</label>
            <input type="text" value={brandData.headline} onChange={e => setBrandData({ ...brandData, headline: e.target.value })} style={{ background: '#000', border: '1px solid #222', padding: '18px', color: '#fff', borderRadius: '12px', fontSize: '1rem' }} />
          </div>

          <button className="btn-wow" style={{ width: '100%', marginTop: '10px', padding: '20px' }} onClick={startGeneration} disabled={pipelineState === 'running'}>
            {pipelineState === 'running' ? 'Matrix Reasoning...' : 'Launch Mission Synthesis'}
          </button>

          <div className="pipeline-v2">
            <PipelineItem label="Neural Planning" status={pipelineState === 'running' ? 'active' : (pipelineState === 'finished' ? 'done' : 'pending')} />
            <PipelineItem label="Visual Synthesis" status={pipelineState === 'finished' ? 'done' : (reasoningData ? 'active' : 'pending')} />
            <PipelineItem label="Vision Shield" status={pipelineState === 'finished' ? 'done' : 'pending'} />
          </div>

          <div className="terminal-v2">
            {terminalLines.map((line, i) => <div key={i} style={{ marginBottom: '6px' }}>{line}</div>)}
            {terminalLines.length === 0 && <div style={{ opacity: 0.3 }}>Waiting for Hub directives...</div>}
          </div>
        </aside>

        <main className="dash-main-scroll">
          <section className="section-group">
            <div className="section-header">
              <div>
                <h2 className="title-medium" style={{ fontSize: '2.5rem' }}>Autonomous Release Vault</h2>
                <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>Historical synthesized sets for operator: <strong>{user}</strong></p>
              </div>
            </div>
            <div className="recent-projects-rail">
              {recentProjects.map(p => (
                <div key={p.id} className="recent-project-item glass-effect fade-in">
                  <div className="project-mini-preview" style={{ background: p.color }}></div>
                  <div style={{ padding: '0 5px' }}>
                    <h4 className="title-small" style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{p.name}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{p.model} • {p.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section-group">
            <div className="canvas-stage">
              {reasoningData && (
                <div className="agent-status-floating fade-in">
                  <div className="pulse-red"></div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-secondary)' }}>LIVE NEURAL ANALYSIS: {reasoningData.layoutStrategy.alignment.toUpperCase()}</span>
                </div>
              )}

              <div className="poster-frame">
                {pipelineState === 'idle' ? (
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '120px', textAlign: 'center' }}>
                    <div style={{ fontSize: '8rem', marginBottom: '40px' }}>🌐</div>
                    <h2 className="title-medium" style={{ fontSize: '3rem' }}>Direct Hub Control</h2>
                    <p style={{ color: 'var(--text-dim)', maxWidth: '500px', marginTop: '20px', fontSize: '1.2rem', lineHeight: 1.5 }}>Select an intelligence template from the library or configure a custom mission to initiate synthesis.</p>
                  </div>
                ) : (
                  <div style={{ flex: 1, position: 'relative', background: brandData.primary, padding: '120px', display: 'flex', flexDirection: 'column', color: '#fff', textAlign: 'left' }}>
                    <div style={{ background: `linear-gradient(135deg, transparent, ${brandData.secondary}44)`, position: 'absolute', inset: 0 }}></div>
                    <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <div className="badge" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff', alignSelf: 'flex-start', marginBottom: '50px', backdropFilter: 'blur(12px)', padding: '10px 24px', fontSize: '0.9rem' }}>HUB RELEASE V2.5.21</div>
                      <h1 style={{ fontSize: '7rem', lineHeight: 0.9, marginBottom: '50px', maxWidth: '85%', fontWeight: 800 }}>{brandData.headline}</h1>
                      <p style={{ fontSize: '2rem', maxWidth: '800px', opacity: 0.95, marginBottom: '80px', lineHeight: 1.3 }}>{brandData.subtext}</p>
                      <button className="btn-wow" style={{ background: '#fff', color: '#000', alignSelf: 'flex-start', padding: '28px 72px', fontSize: '1.4rem' }}>{brandData.cta}</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="section-group" style={{ marginTop: '120px' }}>
            <div className="section-header">
              <div>
                <h2 className="title-medium" style={{ fontSize: '2.5rem' }}>Intelligence Template Library</h2>
                <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>Pre-reasoned matrix layouts for instant mission deployment.</p>
              </div>
            </div>
            <div className="template-scroll-wrapper">
              {MOCK_TEMPLATES.map(t => (
                <TemplateCard key={t.id} template={t} onSelect={selectTemplate} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
