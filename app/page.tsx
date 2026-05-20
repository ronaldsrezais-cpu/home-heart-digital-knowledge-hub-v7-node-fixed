'use client';

import { useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileText,
  Filter,
  Globe2,
  HeartHandshake,
  MapPin,
  MonitorPlay,
  PlayCircle,
  Radio,
  Search,
  ShieldCheck,
  Sparkles,
  Tent,
  UsersRound,
  Wrench,
  X,
} from 'lucide-react';

const audienceFilters = ['All', 'Families', 'Organisations', 'Municipalities', 'Policymakers', 'Coaches'];
const purposeFilters = ['All', 'Activities', 'Toolkits', 'Checklists', 'Policy', 'Videos', 'Templates', 'Evaluation'];
const typeFilters = ['All', 'Guide', 'Toolkit', 'Template', 'Video', 'Checklist', 'Policy brief', 'Report'];

const resourceItems = [
  {
    type: 'Guide',
    purpose: 'Activities',
    title: 'Family Move & Play Activity Cards',
    description: 'Fun, simple activities for families to move, play and connect together at home, outdoors or during community sport days.',
    audiences: ['Families', 'Coaches'],
    Icon: Activity,
    tone: 'yellow',
  },
  {
    type: 'Checklist',
    purpose: 'Checklists',
    title: 'Inclusive Family Sport Event Checklist',
    description: 'A practical checklist to plan and deliver accessible, multilingual and intergenerational family sport activities.',
    audiences: ['Organisations', 'Municipalities'],
    Icon: ClipboardCheck,
    tone: 'green',
  },
  {
    type: 'Report',
    purpose: 'Evaluation',
    title: 'Participant Selection Criteria Model',
    description: 'A model to support fair, transparent and inclusive participant selection, especially for socially at-risk families.',
    audiences: ['Organisations', 'Municipalities', 'Policymakers'],
    Icon: UsersRound,
    tone: 'blue',
  },
  {
    type: 'Guide',
    purpose: 'Templates',
    title: 'Coach Brief: Working with Families',
    description: 'Key principles and tips for coaches and mentors engaging children, parents and grandparents together.',
    audiences: ['Coaches', 'Organisations'],
    Icon: ShieldCheck,
    tone: 'blue',
  },
  {
    type: 'Policy brief',
    purpose: 'Policy',
    title: 'Policy Brief: Family Sport as Social Inclusion',
    description: 'Evidence and recommendations to strengthen inclusive family sport policy and local community practice.',
    audiences: ['Policymakers', 'Municipalities'],
    Icon: FileText,
    tone: 'yellow',
  },
  {
    type: 'Toolkit',
    purpose: 'Toolkits',
    title: 'Home & Heart Festival Replication Toolkit',
    description: 'Tools and templates to replicate the festival model in communities, clubs, municipalities and sport organisations.',
    audiences: ['Organisations', 'Municipalities', 'Policymakers'],
    Icon: Wrench,
    tone: 'green',
  },
  {
    type: 'Video',
    purpose: 'Videos',
    title: 'Festival Recordings and Expert Sessions',
    description: 'A future archive for livestream recordings, expert talks, family stories and coach-led demonstrations.',
    audiences: ['Families', 'Coaches', 'Organisations'],
    Icon: PlayCircle,
    tone: 'blue',
  },
  {
    type: 'Template',
    purpose: 'Evaluation',
    title: 'Participant Feedback Survey Template',
    description: 'Ready-to-adapt questions for collecting feedback, learning outcomes and post-event engagement data.',
    audiences: ['Organisations', 'Municipalities'],
    Icon: CheckCircle2,
    tone: 'yellow',
  },
];

const hubCards = [
  ['For families and communities', 'Practical resources to get active, learn together and stay connected.', UsersRound],
  ['For organisations & municipalities', 'Guides and tools to plan inclusive family sport initiatives.', BookOpen],
  ['For policymakers', 'Evidence-based insights to inform better decisions.', ShieldCheck],
  ['Built together across Europe', 'Sharing knowledge. Strengthening families. Building inclusion.', Globe2],
];

function daysUntilFestival() {
  const eventDate = new Date('2026-08-22T00:00:00+03:00');
  const now = new Date();
  const diff = eventDate.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function generateActivity(age: string, setting: string, time: string, goal: string) {
  const duration = time || '20 minutes';
  const intro = goal === 'calm'
    ? 'A low-pressure family movement session focused on breathing, balance and shared attention.'
    : goal === 'teamwork'
      ? 'A cooperative family challenge where the result depends on communication, encouragement and shared roles.'
      : goal === 'active'
        ? 'A playful high-energy movement circuit designed to get everyone moving safely.'
        : 'A flexible family activity that combines movement, play and simple reflection.';
  return {
    title: goal === 'teamwork' ? 'Family Relay Mission' : goal === 'calm' ? 'Move & Breathe Together' : goal === 'active' ? 'Home & Heart Movement Circuit' : 'Family Play Challenge',
    intro,
    steps: [
      `Set up a safe ${setting || 'indoor or outdoor'} space and agree on a ${duration} family activity window.`,
      age === 'mixed' ? 'Give each generation a role: leader, timekeeper, encourager or route designer.' : 'Let children choose the first movement so they feel ownership from the start.',
      'Complete 3 short rounds: warm-up, main challenge and cool-down reflection.',
      'End with one question: what made the activity easier, more fun or more inclusive?'
    ],
    adapt: 'Make it easier by reducing speed and distance. Make it harder by adding teamwork rules, balance tasks or memory elements.'
  };
}

export default function Page() {
  const [age, setAge] = useState('mixed');
  const [setting, setSetting] = useState('outdoor');
  const [time, setTime] = useState('20 minutes');
  const [goal, setGoal] = useState('teamwork');
  const [query, setQuery] = useState('');
  const [audience, setAudience] = useState('All');
  const [purpose, setPurpose] = useState('All');
  const [type, setType] = useState('All');
  const activity = useMemo(() => generateActivity(age, setting, time, goal), [age, setting, time, goal]);
  const countdown = daysUntilFestival();

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resourceItems.filter((resource) => {
      const matchesQuery = !q || [resource.title, resource.description, resource.type, resource.purpose, ...resource.audiences]
        .join(' ')
        .toLowerCase()
        .includes(q);
      const matchesAudience = audience === 'All' || resource.audiences.includes(audience);
      const matchesPurpose = purpose === 'All' || resource.purpose === purpose;
      const matchesType = type === 'All' || resource.type === type;
      return matchesQuery && matchesAudience && matchesPurpose && matchesType;
    });
  }, [query, audience, purpose, type]);

  const clearFilters = () => {
    setQuery('');
    setAudience('All');
    setPurpose('All');
    setType('All');
  };

  return (
    <main>
      <header className="topbar">
        <div className="container nav">
          <a href="#top" aria-label="Home & Heart Digital Knowledge Hub"><img src="/visuals/home-heart-logo.png" alt="Home & Heart European Family Festival logo" /></a>
          <nav className="navlinks" aria-label="Main navigation">
            <a href="#library">Library</a>
            <a href="#tools">Activity tools</a>
            <a href="#organisations">For organisations</a>
            <a href="#festival">Festival</a>
            <a href="#impact">Impact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="hero hub-hero">
        <div className="container">
          <div className="hero-title">
            <span className="kicker"><Sparkles size={16}/> Home & Heart Digital Knowledge Hub</span>
            <h1>Inclusive family sport resources in one place.</h1>
            <p className="lead">An open digital platform helping families, municipalities, sport organisations and partners access practical resources, activity tools, learning materials and replication guidance.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#library"><BookOpen size={18}/> Explore resources</a>
              <a className="btn secondary" href="#tools"><HeartHandshake size={18}/> Try activity tool</a>
              <a className="btn secondary" href="#festival"><CalendarDays size={18}/> Festival information</a>
            </div>
          </div>

          <div className="hub-panel">
            <div className="hub-logo-row">
              <img className="logo-big" src="/visuals/home-heart-logo.png" alt="Home & Heart identity" />
            </div>
            <div className="hub-overview-grid">
              <article className="about-panel">
                <div className="panel-heading">
                  <span className="round-icon"><BookOpen size={30}/></span>
                  <div><h2>About the Hub</h2><div className="yellow-line" /></div>
                </div>
                <p>The Home & Heart Digital Knowledge Hub is part of the Home & Heart project.</p>
                <p>It will provide resources developed throughout the project, including materials emerging from the pilot event — the European Family Festival — alongside additional tools, guides and learning materials relevant for families, sport organisations, municipalities, partners and other target groups.</p>
                <div className="mini-graphic" aria-hidden="true">
                  <MonitorPlay size={42}/><FileText size={42}/><CheckCircle2 size={42}/>
                </div>
              </article>

              <article id="festival" className="festival-panel">
                <div className="festival-topline">
                  <span className="round-icon tent"><Tent size={31}/></span>
                  <div><h2>European Family Festival</h2><span className="badge strong">Pilot event</span></div>
                </div>
                <div className="festival-content">
                  <div className="countdown-box">
                    <span>Event starts in</span>
                    <strong>{countdown}</strong>
                    <b>days to go</b>
                  </div>
                  <div className="festival-details">
                    <p><CalendarDays size={19}/><strong>Date:</strong> 22 August 2026</p>
                    <p><MapPin size={19}/><strong>Place:</strong> Uzvaras Parks, Riga, Latvia</p>
                    <p><ClipboardCheck size={19}/><strong>Programme:</strong> Coming soon</p>
                    <p><Radio size={19}/><strong>Livestream:</strong> Link not available yet</p>
                  </div>
                </div>
                <div className="park-strip" aria-hidden="true"><span/><span/><span/><span/><span/></div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="library" className="section library-section">
        <div className="container">
          <div className="library-shell">
            <div className="library-heading">
              <span className="round-icon folder"><BookOpen size={28}/></span>
              <div>
                <h2>Resource library</h2>
                <p>Find materials by audience and purpose</p>
              </div>
            </div>
            <p className="intro compact">Search, filter and access practical resources for families, sport organisations, municipalities, policymakers, coaches and project partners.</p>

            <div className="search-filter-card" aria-label="Resource search and filters">
              <label className="searchbox">
                <Search size={20}/>
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search resources by keyword, topic or audience…" />
              </label>
              <div className="filter-row"><span><Filter size={16}/> Audience</span>{audienceFilters.map(item => <button className={audience === item ? 'chip active' : 'chip'} key={item} onClick={() => setAudience(item)}>{item}</button>)}</div>
              <div className="filter-row"><span>Purpose</span>{purposeFilters.map(item => <button className={purpose === item ? 'chip active' : 'chip'} key={item} onClick={() => setPurpose(item)}>{item}</button>)}</div>
              <div className="filter-row"><span>Resource type</span>{typeFilters.map(item => <button className={type === item ? 'chip active' : 'chip'} key={item} onClick={() => setType(item)}>{item}</button>)}</div>
              <div className="filter-meta">
                <strong>{filteredResources.length} resources found</strong>
                <button className="clear" onClick={clearFilters}><X size={16}/> Clear filters</button>
              </div>
            </div>

            <div className="resource-grid">
              {filteredResources.map((resource) => {
                const Icon = resource.Icon;
                return (
                  <article className="resource-card" key={resource.title}>
                    <div className={`resource-visual ${resource.tone}`}><Icon size={44}/></div>
                    <div className="resource-body">
                      <div className="resource-tags"><span>{resource.type}</span><span>{resource.purpose}</span></div>
                      <h3>{resource.title}</h3>
                      <p>{resource.description}</p>
                      <div className="audience-tags">{resource.audiences.map(tag => <em key={tag}>{tag}</em>)}</div>
                    </div>
                    <ChevronRight className="resource-arrow" size={24}/>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="section alt">
        <div className="container tool">
          <div className="panel">
            <h3>Family Activity Generator</h3>
            <p>Generate a practical family movement idea based on age group, setting, available time and activity goal. This gives the Hub an interactive function beyond a normal information website.</p>
            <div className="formgrid">
              <select value={age} onChange={e => setAge(e.target.value)} aria-label="Age group"><option value="mixed">Mixed generations</option><option value="children">Children 4-10</option><option value="teens">Teenagers</option></select>
              <select value={setting} onChange={e => setSetting(e.target.value)} aria-label="Setting"><option value="outdoor">Outdoor</option><option value="indoor">Indoor</option><option value="small indoor">Small indoor space</option></select>
              <select value={time} onChange={e => setTime(e.target.value)} aria-label="Time"><option>10 minutes</option><option>20 minutes</option><option>30 minutes</option></select>
              <select value={goal} onChange={e => setGoal(e.target.value)} aria-label="Goal"><option value="teamwork">Teamwork</option><option value="active">Active movement</option><option value="calm">Calm wellbeing</option><option value="play">Play</option></select>
            </div>
          </div>
          <div className="result">
            <span className="badge">Generated activity</span>
            <h3>{activity.title}</h3>
            <p>{activity.intro}</p>
            <ul>{activity.steps.map(step => <li key={step}>{step}</li>)}</ul>
            <p><strong>Adaptation:</strong> {activity.adapt}</p>
          </div>
        </div>
      </section>

      <section id="organisations" className="section">
        <div className="container">
          <h2>For organisations</h2>
          <p className="intro">This area supports municipalities, sport federations, clubs, schools and NGOs that want to adapt the Home & Heart model locally.</p>
          <div className="grid" style={{marginTop:24}}>
            <article className="card"><span className="badge">Checklist</span><h3>Plan your family sport activity</h3><p>Define the target group, venue, accessibility measures, communication channels, facilitators and evaluation approach.</p></article>
            <article className="card"><span className="badge">Good practice</span><h3>Partner contributions</h3><p>Space for European partners to share national examples, methods and family engagement practices.</p></article>
            <article className="card"><span className="badge">Replication</span><h3>Local adaptation pathway</h3><p>Use the Hub resources to design small-scale community sport days or integrate family activities into existing events.</p></article>
          </div>
        </div>
      </section>

      <section id="impact" className="section alt">
        <div className="container">
          <h2>Impact and online engagement</h2>
          <p className="intro">The Hub tracks the project’s digital reach and supports long-term access after the festival.</p>
          <div className="grid impact-grid" style={{marginTop:24}}>
            {hubCards.map(([title, text, Icon]: any) => <article className="card" key={title}><div className="icon"><Icon size={24}/></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <h2>Home & Heart Digital Knowledge Hub</h2>
          <p>Developed as an open-access digital platform for inclusive family sport, online engagement, learning resources and long-term replication. EU funding visibility text and official programme logos can be added here once final files are available.</p>
        </div>
      </footer>
    </main>
  );
}
