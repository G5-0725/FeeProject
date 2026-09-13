import React, { useEffect, useMemo, useState } from 'react';
import {
  Home, Wrench, ShieldCheck, MapPin, Truck, Search, ShoppingBag, HeartHandshake,
  PawPrint, AlertTriangle, Sun, Moon, LogOut, Plus, X, Star, ThumbsUp, Phone,
  Megaphone, Calendar, Menu, User as UserIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Seed data — everything below lives in React state only.            */
/*  No backend, no database yet: that arrives in a later evaluation.   */
/* ------------------------------------------------------------------ */

const TODAY = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

function nowTime() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

const SEED_NOTICES = [
  { id: 1, title: 'Water supply maintenance', body: 'Water will be shut off in Block B from 10am–1pm on Saturday for tank cleaning.', date: '2 days ago' },
  { id: 2, title: 'Diwali cleaning drive', body: 'Common areas will be deep-cleaned this week. Please clear balconies of stored items before Friday.', date: '4 days ago' },
  { id: 3, title: 'New night guard', body: 'Mr. Ashok joins the night shift from Monday. Please cooperate during ID checks at the gate.', date: '1 week ago' },
];

const SEED_EVENTS = [
  { id: 1, title: "Diwali get-together", date: '12 Sep', time: '6:00 PM · Garden lawn' },
  { id: 2, title: 'Society AGM', date: '20 Sep', time: '11:00 AM · Community hall' },
  { id: 3, title: "Kids' painting contest", date: '27 Sep', time: '4:00 PM · Clubhouse' },
];

const SEED_POLL = {
  question: 'Where should the new gym equipment go?',
  options: [
    { text: 'Clubhouse basement', votes: 14 },
    { text: 'Terrace', votes: 9 },
    { text: 'Community hall corner', votes: 5 },
  ],
};

const SEED_MAINTENANCE = [
  { id: 1, issue: 'Lift not working', location: 'Block B', house: 'B-204', name: 'Aarohi Bhatia', status: 'In Progress', assignedTo: 'Vikram · Lift Technician', date: 'Today', rating: null },
  { id: 2, issue: 'Water leakage in basement', location: 'Block A parking', house: 'A-101', name: 'Kunal Verma', status: 'Open', assignedTo: null, date: 'Yesterday', rating: null },
  { id: 3, issue: 'Streetlight flickering', location: 'Near Gate 2', house: 'C-305', name: 'Meher Khanna', status: 'Completed', assignedTo: 'Rohan · Electrician', date: '3 days ago', rating: 4 },
];

const SEED_SERVICES = [
  { id: 1, category: 'Plumber', name: 'Mahesh Plumbing Services', phone: '98765 43210', addedBy: 'A-101', reviews: [{ house: 'B-204', stars: 5, comment: 'Fixed our tap in 10 minutes.' }] },
  { id: 2, category: 'Electrician', name: 'Rohan Electricals', phone: '91234 56780', addedBy: 'C-305', reviews: [{ house: 'A-101', stars: 4, comment: 'Reliable, slightly pricey.' }] },
  { id: 3, category: 'Maid', name: 'Shanti Home Care', phone: '99887 66554', addedBy: 'B-204', reviews: [] },
];

const SEED_PLACES = [
  { id: 1, category: 'Hospital', name: 'Fortis Hospital', distance: '1.2 km', house: 'A-101' },
  { id: 2, category: 'Grocery', name: 'More Supermarket', distance: '0.4 km', house: 'B-204' },
  { id: 3, category: 'Park', name: 'Nehru Park', distance: '0.6 km', house: 'C-305' },
];

const SEED_VISITORS = [
  { id: 1, name: 'Swiggy delivery', type: 'Delivery', flat: 'A-101', purpose: 'Food delivery', time: '8:42 PM', status: 'Checked out' },
  { id: 2, name: 'Mr. Arora (guest)', type: 'Visitor', flat: 'B-204', purpose: 'Family visit', time: '6:10 PM', status: 'Checked in' },
];

const SEED_LOSTFOUND = [
  { id: 1, type: 'Found', category: 'Keys', description: 'A bunch of keys with a red keychain', location: 'Near Block C lift', house: 'C-305', date: 'Today' },
  { id: 2, type: 'Lost', category: 'Pet', description: 'Small brown cat, answers to Mochi', location: 'Block A garden', house: 'A-101', date: 'Yesterday' },
];

const SEED_MARKET = [
  { id: 1, item: 'Study table', category: 'Furniture', price: '1500', condition: 'Good', house: 'B-204', name: 'Aarohi Bhatia', date: '2 days ago' },
  { id: 2, item: 'Bookshelf', category: 'Furniture', price: '800', condition: 'Fair', house: 'A-101', name: 'Kunal Verma', date: '5 days ago' },
];

const SEED_HELP = [
  { id: 1, need: 'O+ blood donor needed urgently', urgency: 'Urgent', house: 'C-305', name: 'Meher Khanna', date: 'Today', helpers: ['A-101'] },
  { id: 2, need: 'Can someone lend a drill machine?', urgency: 'Normal', house: 'B-204', name: 'Aarohi Bhatia', date: 'Yesterday', helpers: [] },
];

const SEED_PETS = [
  { id: 1, type: 'Pet Walker', title: 'Looking for an evening dog walker', details: 'For a friendly labrador, 6–7pm daily.', house: 'A-101', date: '3 days ago' },
  { id: 2, type: 'Vet Recommendation', title: "Dr. Neha's clinic", details: 'Great with nervous pets, open till 9pm.', house: 'C-305', date: '1 week ago' },
];

const SEED_SAFETY = [
  { id: 1, issue: 'Broken light', location: 'Block B stairwell', description: 'Been out for a week, quite dark at night.', house: 'B-204', date: '4 days ago', votes: 6, votedBy: ['B-204', 'A-101'], status: 'Reported' },
  { id: 2, issue: 'Open manhole', location: 'Behind Block C', description: '', house: 'C-305', date: '2 days ago', votes: 9, votedBy: ['C-305'], status: 'Acknowledged' },
];

const STATUS_FLOW = ['Open', 'Assigned', 'In Progress', 'Completed'];

function assignWorker(issue) {
  const t = issue.toLowerCase();
  if (t.includes('electric') || t.includes('wiring') || t.includes('light')) return 'Rohan · Electrician';
  if (t.includes('water') || t.includes('leak') || t.includes('pipe') || t.includes('plumb')) return 'Mahesh · Plumber';
  if (t.includes('lift') || t.includes('elevator')) return 'Vikram · Lift Technician';
  return 'Maintenance Staff';
}

function statusTone(status) {
  return status === 'Completed' ? 'success' : status === 'Open' ? 'warning' : 'info';
}

/* ------------------------------------------------------------------ */
/*  Small UI atoms                                                     */
/* ------------------------------------------------------------------ */

function Field({ label, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}

function Button({ variant = 'ghost', className = '', type = 'button', children, ...props }) {
  return (
    <button type={type} className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Badge({ tone = 'default', className = '', children }) {
  return <span className={`badge badge-${tone} ${className}`}>{children}</span>;
}

function PageHeader({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="page-header">
      <div className="page-header-text">
        <h1><Icon size={22} /> {title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="empty-state">
      <p>{text}</p>
    </div>
  );
}

function StatChip({ label, value, icon: Icon, onClick }) {
  return (
    <button type="button" className="stat-chip" onClick={onClick} aria-label={`View ${label.toLowerCase()}`}>
      <Icon size={18} />
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Generic Board — powers the simpler feed-style modules              */
/* ------------------------------------------------------------------ */

function Board({ user, icon, title, subtitle, addLabel = 'Add', fields, filters, items, setItems, renderItem, itemExtra }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState(filters ? filters[0].key : null);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState(() => {
    const f = {};
    fields.forEach((fl) => { f[fl.key] = fl.type === 'select' ? fl.options[0] : ''; });
    return f;
  });

  function resetForm() {
    const f = {};
    fields.forEach((fl) => { f[fl.key] = fl.type === 'select' ? fl.options[0] : ''; });
    setForm(f);
    setFormError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const missing = fields.some((fl) => fl.required !== false && fl.type !== 'select' && !String(form[fl.key] || '').trim());
    if (missing) {
      setFormError('Please complete the required fields before posting.');
      return;
    }
    const newItem = {
      id: Date.now(),
      date: TODAY,
      house: user.house,
      name: user.name,
      ...form,
      ...(itemExtra ? itemExtra() : {}),
    };
    setItems((prev) => [newItem, ...prev]);
    resetForm();
    setOpen(false);
  }

  const filtered = filters ? items.filter((it) => filters.find((f) => f.key === filter)?.test(it)) : items;

  return (
    <div className="page">
      <PageHeader
        icon={icon}
        title={title}
        subtitle={subtitle}
        action={
          <Button variant="primary" onClick={() => { setOpen((o) => !o); setFormError(''); }}>
            {open ? <X size={16} /> : <Plus size={16} />}<span>{open ? 'Cancel' : addLabel}</span>
          </Button>
        }
      />
      {filters && (
        <div className="chip-row">
          {filters.map((f) => (
            <button type="button" key={f.key} className={'chip' + (filter === f.key ? ' chip-active' : '')} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      )}
      {open && (
        <form className="add-panel" onSubmit={handleSubmit}>
          {fields.map((fl) => (
            <Field key={fl.key} label={fl.label}>
              {fl.type === 'select' ? (
                <select className="input" value={form[fl.key]} onChange={(e) => { setForm((f) => ({ ...f, [fl.key]: e.target.value })); setFormError(''); }}>
                  {fl.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : fl.type === 'textarea' ? (
                <textarea className="input textarea" placeholder={fl.placeholder} value={form[fl.key]} onChange={(e) => { setForm((f) => ({ ...f, [fl.key]: e.target.value })); setFormError(''); }} />
              ) : (
                <input className="input" type="text" placeholder={fl.placeholder} value={form[fl.key]} onChange={(e) => { setForm((f) => ({ ...f, [fl.key]: e.target.value })); setFormError(''); }} />
              )}
            </Field>
          ))}
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <Button type="submit" variant="primary">{addLabel}</Button>
        </form>
      )}
      {filtered.length === 0 ? (
        <EmptyState text={`Nothing here yet. Tap “${addLabel}” to get started.`} />
      ) : (
        <div className="board-list">
          {filtered.map((item) => renderItem(item))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Login                                                              */
/* ------------------------------------------------------------------ */

function LoginScreen({ theme, onToggleTheme, onLogin }) {
  const [name, setName] = useState('');
  const [house, setHouse] = useState('');
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !house.trim()) {
      setError('Enter both your name and house number to continue.');
      return;
    }
    setError('');
    onLogin({ name: name.trim(), house: house.trim().toUpperCase() });
  }

  return (
    <div className="login-screen">
      <button type="button" className="icon-btn login-theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
      </button>
      <div className="login-visual">
        <svg viewBox="0 0 320 260" className="skyline-svg" aria-hidden="true">
          <rect x="20" y="120" width="70" height="120" rx="4" />
          <rect x="100" y="80" width="60" height="160" rx="4" />
          <polygon points="100,80 130,50 160,80" />
          <rect x="170" y="140" width="80" height="100" rx="4" />
          <rect x="260" y="100" width="45" height="140" rx="4" />
          <circle className="lamp-dot" cx="55" cy="150" r="4" />
          <circle className="lamp-dot" cx="130" cy="112" r="4" />
          <circle className="lamp-dot" cx="200" cy="165" r="4" />
          <circle className="lamp-dot" cx="282" cy="130" r="4" />
          <circle className="lamp-dot" cx="70" cy="180" r="4" />
        </svg>
        <h2>NestLink</h2>
        <p>Your community, connected — beyond visitor logs and security gates.</p>
      </div>
      <div className="login-panel">
        <form onSubmit={submit} className="login-form" noValidate>
          <h1>Welcome home</h1>
          <p className="text-muted">Enter your name and house number to see NestLink for your flat.</p>
          <Field label="Your name">
            <input
              className={'input' + (error && !name.trim() ? ' input-error' : '')}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aarohi Bhatia"
              autoFocus
            />
          </Field>
          <Field label="House / flat number">
            <input
              className={'input' + (error && !house.trim() ? ' input-error' : '')}
              value={house}
              onChange={(e) => setHouse(e.target.value)}
              placeholder="e.g. B-204"
            />
          </Field>
          {error && <p className="login-error" role="alert">{error}</p>}
          <Button type="submit" variant="primary" className="login-submit">Enter NestLink</Button>
          <p className="login-note">No accounts yet — this early build keeps everything in this browser tab, nothing is saved beyond your visit.</p>
        </form>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Shell — sidebar + topbar                                           */
/* ------------------------------------------------------------------ */

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'maintenance', label: 'Maintenance', icon: Wrench },
  { id: 'services', label: 'Local Services', icon: ShieldCheck },
  { id: 'nearby', label: 'Nearby Places', icon: MapPin },
  { id: 'visitors', label: 'Visitors & Deliveries', icon: Truck },
  { id: 'lostfound', label: 'Lost & Found', icon: Search },
  { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
  { id: 'help', label: 'Community Help', icon: HeartHandshake },
  { id: 'pets', label: 'Pet Community', icon: PawPrint },
  { id: 'safety', label: 'Safety Reports', icon: AlertTriangle },
];

function Sidebar({ page, onNavigate, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <button type="button" className="sidebar-scrim" onClick={onClose} aria-label="Close navigation menu" />}
      <aside className={'sidebar' + (mobileOpen ? ' sidebar-open' : '')} aria-label="Primary navigation">
        <div className="sidebar-brand">
          <span className="brand-mark">N</span>
          <span className="brand-word">NestLink</span>
        </div>
        <nav className="nav-list" aria-label="NestLink pages">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              className={'nav-item' + (page === n.id ? ' nav-item-active' : '')}
              aria-current={page === n.id ? 'page' : undefined}
              onClick={() => { onNavigate(n.id); onClose(); }}
            >
              <n.icon size={18} />
              <span>{n.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">v0.1 · Evaluation 1 build</div>
      </aside>
    </>
  );
}

function TopBar({ user, page, theme, onToggleTheme, onMenu, onLogout }) {
  const current = NAV.find((n) => n.id === page);
  return (
    <header className="topbar">
      <button type="button" className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button>
      <div className="topbar-title">{current ? current.label : 'NestLink'}</div>
      <div className="topbar-right">
        <span className="user-chip"><UserIcon size={14} /> {user.name} · House {user.house}</span>
        <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button type="button" className="icon-btn" onClick={onLogout} aria-label="Switch resident"><LogOut size={18} /></button>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Dashboard                                                          */
/* ------------------------------------------------------------------ */

function Dashboard({ user, notices, events, poll, onVote, stats, onNavigate }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const total = poll.options.reduce((s, o) => s + o.votes, 0) || 1;

  return (
    <div className="page">
      <div className="hero">
        <p className="hero-eyebrow">{TODAY}</p>
        <h1>{greeting}, {user.name.split(' ')[0]}</h1>
        <p className="hero-sub">Here's what's happening around House {user.house} today.</p>
      </div>
      <div className="stat-row">
        <StatChip label="Open repairs" value={stats.maintenanceOpen} icon={Wrench} onClick={() => onNavigate('maintenance')} />
        <StatChip label="Upcoming events" value={stats.upcomingEvents} icon={Calendar} onClick={() => onNavigate('dashboard')} />
        <StatChip label="Marketplace items" value={stats.marketplaceCount} icon={ShoppingBag} onClick={() => onNavigate('marketplace')} />
        <StatChip label="Help requests" value={stats.helpOpen} icon={HeartHandshake} onClick={() => onNavigate('help')} />
      </div>
      <div className="dash-grid">
        <div className="notice-board">
          <h2><Megaphone size={18} /> Notices</h2>
          <div className="notice-stack">
            {notices.map((n, i) => (
              <div key={n.id} className="notice-card" style={{ transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)` }}>
                <span className="notice-pin" />
                <h3>{n.title}</h3>
                <p>{n.body}</p>
                <span className="notice-date">{n.date}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="dash-side">
          <div className="side-card">
            <h2><Calendar size={18} /> Upcoming events</h2>
            <ul className="event-list">
              {events.map((ev) => (
                <li key={ev.id}>
                  <div className="event-date">{ev.date}</div>
                  <div><strong>{ev.title}</strong><br /><span className="text-muted">{ev.time}</span></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="side-card">
            <h2>Community poll</h2>
            <p className="text-muted poll-q">{poll.question}</p>
            {poll.options.map((opt, idx) => {
              const pct = Math.round((opt.votes / total) * 100);
              return (
                <button
                  key={idx}
                  className="poll-option"
                  disabled={poll.voted}
                  style={poll.voted ? { '--pct': pct + '%' } : undefined}
                  onClick={() => onVote(idx)}
                >
                  <span>{opt.text}</span>
                  {poll.voted && <span className="poll-pct">{pct}%</span>}
                </button>
              );
            })}
            {poll.voted && <p className="poll-thanks">Thanks for voting!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Maintenance & Repairs                                              */
/* ------------------------------------------------------------------ */

function Maintenance({ user, requests, setRequests }) {
  const [open, setOpen] = useState(false);
  const [issue, setIssue] = useState('');
  const [location, setLocation] = useState('');
  const [filter, setFilter] = useState('all');

  function submit(e) {
    e.preventDefault();
    if (!issue.trim() || !location.trim()) return;
    setRequests((prev) => [{ id: Date.now(), issue, location, house: user.house, name: user.name, status: 'Open', assignedTo: null, date: TODAY, rating: null }, ...prev]);
    setIssue(''); setLocation(''); setOpen(false);
  }

  function advance(id) {
    setRequests((prev) => prev.map((r) => {
      if (r.id !== id) return r;
      const idx = STATUS_FLOW.indexOf(r.status);
      const next = STATUS_FLOW[Math.min(idx + 1, STATUS_FLOW.length - 1)];
      const assignedTo = next === 'Assigned' && !r.assignedTo ? assignWorker(r.issue) : r.assignedTo;
      return { ...r, status: next, assignedTo };
    }));
  }

  function rate(id, stars) {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, rating: stars } : r)));
  }

  const visible = requests.filter((r) => (filter === 'all' ? true : filter === 'mine' ? r.house === user.house : r.status === filter));

  return (
    <div className="page">
      <PageHeader
        icon={Wrench}
        title="Maintenance & Repairs"
        subtitle="Raise a request and track it through to completion."
        action={
          <Button variant="primary" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={16} /> : <Plus size={16} />}<span>{open ? 'Cancel' : 'Raise request'}</span>
          </Button>
        }
      />
      <div className="chip-row">
        {[['all', 'All'], ['mine', 'My requests'], ['Open', 'Open'], ['In Progress', 'In progress'], ['Completed', 'Completed']].map(([k, l]) => (
          <button type="button" key={k} className={'chip' + (filter === k ? ' chip-active' : '')} aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>
        ))}
      </div>
      {open && (
        <form className="add-panel" onSubmit={submit}>
          <Field label="What's the issue?"><input className="input" value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="e.g. Lift not working" required /></Field>
          <Field label="Location"><input className="input" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Block B, ground floor" required /></Field>
          <Button type="submit" variant="primary">Submit request</Button>
        </form>
      )}
      {visible.length === 0 ? <EmptyState text="No maintenance requests here." /> : (
        <div className="ticket-list">
          {visible.map((r) => (
            <div key={r.id} className={`ticket ticket-${r.status.replace(' ', '-').toLowerCase()}`}>
              <div className="ticket-main">
                <div>
                  <h3>{r.issue}</h3>
                  <p className="text-muted">{r.location} · House {r.house} · {r.date}</p>
                  {r.assignedTo && <p className="text-muted">Assigned to {r.assignedTo}</p>}
                </div>
                <Badge tone={statusTone(r.status)}>{r.status}</Badge>
              </div>
              <div className="ticket-actions">
                {r.status !== 'Completed' ? (
                  <Button variant="ghost" onClick={() => advance(r.id)}>Mark as {STATUS_FLOW[STATUS_FLOW.indexOf(r.status) + 1]}</Button>
                ) : r.house === user.house && !r.rating ? (
                  <div className="rate-row">
                    <span className="text-muted">Rate the fix:</span>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button type="button" key={s} className="star-btn" onClick={() => rate(r.id, s)} aria-label={`Rate this repair ${s} out of 5 stars`}><Star size={16} fill={s <= (r.rating || 0) ? 'currentColor' : 'none'} /></button>
                    ))}
                  </div>
                ) : r.rating ? (
                  <div className="rate-row">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill={s <= r.rating ? 'currentColor' : 'none'} className="star-static" />)}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Verified Local Services                                            */
/* ------------------------------------------------------------------ */

const SERVICE_CATEGORIES = ['Plumber', 'Electrician', 'Maid', 'Tutor', 'Cook', 'Carpenter', 'Driver', 'Pet Sitter'];

function Services({ user, services, setServices }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ category: SERVICE_CATEGORIES[0], name: '', phone: '' });
  const [reviewOpenId, setReviewOpenId] = useState(null);
  const [reviewDraft, setReviewDraft] = useState({ stars: 5, comment: '' });

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setServices((prev) => [{ id: Date.now(), ...form, addedBy: user.house, reviews: [] }, ...prev]);
    setForm({ category: SERVICE_CATEGORIES[0], name: '', phone: '' });
    setOpen(false);
  }

  function addReview(id) {
    if (!reviewDraft.comment.trim()) return;
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, reviews: [...s.reviews, { house: user.house, stars: reviewDraft.stars, comment: reviewDraft.comment }] } : s)));
    setReviewDraft({ stars: 5, comment: '' });
    setReviewOpenId(null);
  }

  const visible = filter === 'All' ? services : services.filter((s) => s.category === filter);

  return (
    <div className="page">
      <PageHeader
        icon={ShieldCheck}
        title="Verified Local Services"
        subtitle="Recommended and reviewed by your neighbours, not strangers on the internet."
        action={
          <Button variant="primary" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={16} /> : <Plus size={16} />}<span>{open ? 'Cancel' : 'Recommend someone'}</span>
          </Button>
        }
      />
      <div className="chip-row">
        <button type="button" className={'chip' + (filter === 'All' ? ' chip-active' : '')} aria-pressed={filter === 'All'} onClick={() => setFilter('All')}>All</button>
        {SERVICE_CATEGORIES.map((c) => (
          <button type="button" key={c} className={'chip' + (filter === c ? ' chip-active' : '')} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      {open && (
        <form className="add-panel" onSubmit={submit}>
          <Field label="Category">
            <select className="input" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
              {SERVICE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Name"><input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Mahesh Sharma" required /></Field>
          <Field label="Phone"><input className="input" type="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="e.g. 98765 43210" required /></Field>
          <Button type="submit" variant="primary">Add to directory</Button>
        </form>
      )}
      <div className="grid">
        {visible.map((s) => {
          const avg = s.reviews.length ? s.reviews.reduce((a, r) => a + r.stars, 0) / s.reviews.length : null;
          return (
            <div key={s.id} className="service-card">
              <Badge tone="default">{s.category}</Badge>
              <h3>{s.name}</h3>
              <a className="phone-link" href={`tel:${s.phone.replace(/\s/g, '')}`} aria-label={`Call ${s.name} at ${s.phone}`}><Phone size={14} /> {s.phone}</a>
              <div className="rating-row">
                {avg ? (
                  <>
                    {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={14} fill={n <= Math.round(avg) ? 'currentColor' : 'none'} />)}
                    <span className="text-muted">{avg.toFixed(1)} · {s.reviews.length} review{s.reviews.length > 1 ? 's' : ''}</span>
                  </>
                ) : <span className="text-muted">No reviews yet</span>}
              </div>
              {s.reviews.slice(-2).map((r, i) => (
                <p key={i} className="review-line"><strong>House {r.house}</strong> — {r.comment}</p>
              ))}
              {reviewOpenId === s.id ? (
                <div className="review-form">
                  <div className="star-picker">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" className="star-btn" onClick={() => setReviewDraft((d) => ({ ...d, stars: n }))} aria-label={`Give ${n} out of 5 stars`}>
                        <Star size={16} fill={n <= reviewDraft.stars ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                  <input className="input" placeholder="How was your experience?" aria-label="Your review" value={reviewDraft.comment} onChange={(e) => setReviewDraft((d) => ({ ...d, comment: e.target.value }))} />
                  <Button variant="primary" onClick={() => addReview(s.id)}>Post review</Button>
                </div>
              ) : (
                <Button variant="ghost" onClick={() => { setReviewOpenId(s.id); setReviewDraft({ stars: 5, comment: '' }); }}>Add a review</Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Marketplace                                                        */
/* ------------------------------------------------------------------ */

const MARKET_CATEGORIES = ['Furniture', 'Books', 'Cycles', 'Plants', 'Electronics', 'Other'];
const CONDITIONS = ['New', 'Like new', 'Good', 'Fair'];

function Marketplace({ user, listings, setListings }) {
  const [open, setOpen] = useState(false);
  const [revealId, setRevealId] = useState(null);
  const [form, setForm] = useState({ item: '', category: MARKET_CATEGORIES[0], price: '', condition: CONDITIONS[0] });

  function submit(e) {
    e.preventDefault();
    if (!form.item.trim() || !form.price.trim()) return;
    setListings((prev) => [{ id: Date.now(), ...form, house: user.house, name: user.name, date: TODAY }, ...prev]);
    setForm({ item: '', category: MARKET_CATEGORIES[0], price: '', condition: CONDITIONS[0] });
    setOpen(false);
  }

  return (
    <div className="page">
      <PageHeader
        icon={ShoppingBag}
        title="Community Marketplace"
        subtitle="Buy and sell within the society — no shipping, no strangers."
        action={
          <Button variant="primary" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={16} /> : <Plus size={16} />}<span>{open ? 'Cancel' : 'Sell something'}</span>
          </Button>
        }
      />
      {open && (
        <form className="add-panel" onSubmit={submit}>
          <Field label="Item"><input className="input" value={form.item} onChange={(e) => setForm((f) => ({ ...f, item: e.target.value }))} placeholder="e.g. Study table" required /></Field>
          <Field label="Category">
            <select className="input" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
              {MARKET_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Price (₹)"><input className="input" type="number" min="1" inputMode="numeric" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} placeholder="e.g. 1500" required /></Field>
          <Field label="Condition">
            <select className="input" value={form.condition} onChange={(e) => setForm((f) => ({ ...f, condition: e.target.value }))}>
              {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Button type="submit" variant="primary">List item</Button>
        </form>
      )}
      {listings.length === 0 ? <EmptyState text="No listings yet. Be the first to sell something." /> : (
        <div className="grid">
          {listings.map((l) => (
            <div key={l.id} className="market-card">
              <div className="price-tag">₹{Number(l.price).toLocaleString('en-IN')}</div>
              <Badge tone="default">{l.category}</Badge>
              <h3>{l.item}</h3>
              <p className="text-muted">{l.condition} · {l.date}</p>
              <p className="text-muted">House {l.house}{l.house === user.house && <Badge tone="info" className="ml">Yours</Badge>}</p>
              {l.house !== user.house && (
                revealId === l.id ? (
                  <p className="review-line">Contact {l.name} at House {l.house}.</p>
                ) : (
                  <Button variant="ghost" onClick={() => setRevealId(l.id)}>Contact seller</Button>
                )
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Visitors & Deliveries                                              */
/* ------------------------------------------------------------------ */

const VISITOR_TYPES = ['Visitor', 'Delivery', 'Cab', 'House Help'];

function Visitors({ user, log, setLog }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('mine');
  const [form, setForm] = useState({ name: '', type: VISITOR_TYPES[0], purpose: '' });

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setLog((prev) => [{ id: Date.now(), ...form, flat: user.house, time: nowTime(), status: 'Checked in' }, ...prev]);
    setForm({ name: '', type: VISITOR_TYPES[0], purpose: '' });
    setOpen(false);
  }

  function checkout(id) {
    setLog((prev) => prev.map((v) => (v.id === id ? { ...v, status: 'Checked out' } : v)));
  }

  const visible = tab === 'mine' ? log.filter((v) => v.flat === user.house) : log;

  return (
    <div className="page">
      <PageHeader
        icon={Truck}
        title="Visitors & Deliveries"
        subtitle="Expect someone, and keep a log for your flat."
        action={
          <Button variant="primary" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={16} /> : <Plus size={16} />}<span>{open ? 'Cancel' : 'Expect someone'}</span>
          </Button>
        }
      />
      <div className="chip-row">
        <button type="button" className={'chip' + (tab === 'mine' ? ' chip-active' : '')} aria-pressed={tab === 'mine'} onClick={() => setTab('mine')}>My flat</button>
        <button type="button" className={'chip' + (tab === 'all' ? ' chip-active' : '')} aria-pressed={tab === 'all'} onClick={() => setTab('all')}>Whole society</button>
      </div>
      {open && (
        <form className="add-panel" onSubmit={submit}>
          <Field label="Name"><input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Zomato delivery" required /></Field>
          <Field label="Type">
            <select className="input" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
              {VISITOR_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Purpose (optional)"><input className="input" value={form.purpose} onChange={(e) => setForm((f) => ({ ...f, purpose: e.target.value }))} placeholder="e.g. Package delivery" /></Field>
          <Button type="submit" variant="primary">Add to log</Button>
        </form>
      )}
      {visible.length === 0 ? <EmptyState text="No entries logged yet." /> : (
        <div className="ticket-list">
          {visible.map((v) => (
            <div key={v.id} className="ticket">
              <div className="ticket-main">
                <div>
                  <h3>{v.name}</h3>
                  <p className="text-muted">{v.type}{v.purpose ? ` · ${v.purpose}` : ''} · Flat {v.flat} · {v.time}</p>
                </div>
                <Badge tone={v.status === 'Checked in' ? 'warning' : 'success'}>{v.status}</Badge>
              </div>
              {v.status === 'Checked in' && v.flat === user.house && (
                <div className="ticket-actions"><Button variant="ghost" onClick={() => checkout(v.id)}>Mark checked out</Button></div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Simple feed modules built on Board                                 */
/* ------------------------------------------------------------------ */

function NearbyPlaces({ user, places, setPlaces }) {
  return (
    <Board
      user={user}
      icon={MapPin}
      title="Nearby Places"
      subtitle="Useful spots around the society, mapped by the people who use them."
      addLabel="Add a place"
      fields={[
        { key: 'category', label: 'Category', type: 'select', options: ['Hospital', 'Pharmacy', 'Grocery', 'Gym', 'Park', 'School', 'Other'] },
        { key: 'name', label: 'Name', type: 'text', placeholder: 'e.g. Fortis Hospital' },
        { key: 'distance', label: 'Distance', type: 'text', placeholder: 'e.g. 0.8 km' },
      ]}
      items={places}
      setItems={setPlaces}
      renderItem={(p) => (
        <div key={p.id} className="row-card">
          <div className="row-card-icon"><MapPin size={16} /></div>
          <div className="row-card-body">
            <h3>{p.name}</h3>
            <p className="text-muted">{p.category} · {p.distance} · added by House {p.house}</p>
          </div>
        </div>
      )}
    />
  );
}

function LostFound({ user, items, setItems }) {
  return (
    <Board
      user={user}
      icon={Search}
      title="Lost & Found"
      subtitle="Reunite people with their things."
      addLabel="Report an item"
      filters={[
        { key: 'all', label: 'All', test: () => true },
        { key: 'Lost', label: 'Lost', test: (it) => it.type === 'Lost' },
        { key: 'Found', label: 'Found', test: (it) => it.type === 'Found' },
      ]}
      fields={[
        { key: 'type', label: 'Type', type: 'select', options: ['Lost', 'Found'] },
        { key: 'category', label: 'Category', type: 'select', options: ['Keys', 'Wallet', 'Pet', 'Cycle', 'Documents', 'Packages', 'Other'] },
        { key: 'description', label: 'Description', type: 'text', placeholder: 'e.g. Blue backpack with a laptop' },
        { key: 'location', label: 'Last seen / found at', type: 'text', placeholder: 'e.g. Near Block C gate' },
      ]}
      items={items}
      setItems={setItems}
      renderItem={(it) => (
        <div key={it.id} className="row-card">
          <Badge tone={it.type === 'Lost' ? 'danger' : 'success'}>{it.type}</Badge>
          <div className="row-card-body">
            <h3>{it.category} — {it.description}</h3>
            <p className="text-muted">{it.location} · House {it.house} · {it.date}</p>
          </div>
        </div>
      )}
    />
  );
}

function CommunityHelp({ user, items, setItems }) {
  function offerHelp(id) {
    setItems((prev) => prev.map((it) => (it.id === id && !it.helpers.includes(user.house) ? { ...it, helpers: [...it.helpers, user.house] } : it)));
  }
  return (
    <Board
      user={user}
      icon={HeartHandshake}
      title="Community Help"
      subtitle="Ask your neighbours before you ask the internet."
      addLabel="Ask for help"
      fields={[
        { key: 'need', label: 'What do you need?', type: 'text', placeholder: 'e.g. O+ blood donor needed' },
        { key: 'urgency', label: 'Urgency', type: 'select', options: ['Normal', 'Urgent'] },
      ]}
      itemExtra={() => ({ helpers: [] })}
      items={items}
      setItems={setItems}
      renderItem={(it) => (
        <div key={it.id} className="row-card">
          <Badge tone={it.urgency === 'Urgent' ? 'danger' : 'default'}>{it.urgency}</Badge>
          <div className="row-card-body">
            <h3>{it.need}</h3>
            <p className="text-muted">Asked by House {it.house} · {it.date}</p>
            {it.helpers.length > 0 && <p className="text-muted">Helping: {it.helpers.map((h) => `House ${h}`).join(', ')}</p>}
          </div>
          {it.house !== user.house && (
            <Button variant={it.helpers.includes(user.house) ? 'ghost' : 'primary'} disabled={it.helpers.includes(user.house)} onClick={() => offerHelp(it.id)}>
              {it.helpers.includes(user.house) ? 'You offered' : 'I can help'}
            </Button>
          )}
        </div>
      )}
    />
  );
}

function PetCommunity({ user, items, setItems }) {
  return (
    <Board
      user={user}
      icon={PawPrint}
      title="Pet Community"
      subtitle="For the four-legged residents of NestLink."
      addLabel="Post something"
      filters={[
        { key: 'all', label: 'All', test: () => true },
        { key: 'Lost Pet', label: 'Lost pet', test: (it) => it.type === 'Lost Pet' },
        { key: 'Pet Walker', label: 'Pet walkers', test: (it) => it.type === 'Pet Walker' },
        { key: 'Vet Recommendation', label: 'Vets', test: (it) => it.type === 'Vet Recommendation' },
        { key: 'Adoption', label: 'Adoption', test: (it) => it.type === 'Adoption' },
      ]}
      fields={[
        { key: 'type', label: 'Type', type: 'select', options: ['Lost Pet', 'Pet Walker', 'Vet Recommendation', 'Adoption'] },
        { key: 'title', label: 'Title', type: 'text', placeholder: 'e.g. Buddy, golden retriever' },
        { key: 'details', label: 'Details (optional)', type: 'textarea', placeholder: 'Add anything neighbours should know', required: false },
      ]}
      items={items}
      setItems={setItems}
      renderItem={(it) => (
        <div key={it.id} className="row-card">
          <div className="row-card-icon"><PawPrint size={16} /></div>
          <div className="row-card-body">
            <h3>{it.title}</h3>
            <p className="text-muted">{it.type} · House {it.house} · {it.date}</p>
            {it.details && <p>{it.details}</p>}
          </div>
        </div>
      )}
    />
  );
}

function SafetyReports({ user, items, setItems }) {
  function vote(id) {
    setItems((prev) => prev.map((it) => (it.id === id && !it.votedBy.includes(user.house) ? { ...it, votes: it.votes + 1, votedBy: [...it.votedBy, user.house] } : it)));
  }
  const sorted = [...items].sort((a, b) => b.votes - a.votes);
  return (
    <Board
      user={user}
      icon={AlertTriangle}
      title="Safety Reports"
      subtitle="Flag it once, and the community votes it up the priority list."
      addLabel="Report an issue"
      fields={[
        { key: 'issue', label: 'Issue', type: 'select', options: ['Broken light', 'Water leakage', 'Suspicious activity', 'Garbage not collected', 'Open manhole', 'Other'] },
        { key: 'location', label: 'Location', type: 'text', placeholder: 'e.g. Block A stairwell' },
        { key: 'description', label: 'Details (optional)', type: 'textarea', placeholder: 'Anything else worth knowing', required: false },
      ]}
      itemExtra={() => ({ votes: 1, votedBy: [user.house], status: 'Reported' })}
      items={sorted}
      setItems={setItems}
      renderItem={(it) => (
        <div key={it.id} className="row-card">
          <button className="vote-btn" disabled={it.votedBy.includes(user.house)} onClick={() => vote(it.id)}>
            <ThumbsUp size={16} fill={it.votedBy.includes(user.house) ? 'currentColor' : 'none'} />
            <span>{it.votes}</span>
          </button>
          <div className="row-card-body">
            <h3>{it.issue}</h3>
            <p className="text-muted">{it.location} · House {it.house} · {it.date}</p>
            {it.description && <p>{it.description}</p>}
          </div>
          <Badge tone="warning">{it.status}</Badge>
        </div>
      )}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600;700&display=swap');

.nestlink-root, .nestlink-root * { box-sizing: border-box; }
.nestlink-root {
  font-family: var(--font-body);
  color: var(--text);
  background: var(--bg);
  min-height: 100vh;
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Work Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --radius-s: 8px; --radius-m: 14px; --radius-l: 24px;
}
.nestlink-root[data-theme='light'] {
  --bg:#F2F3EC; --surface:#FFFFFF; --surface-alt:#EAEBDD; --border:#DCDCC8;
  --text:#23291F; --text-muted:#6B7161;
  --accent:#C9791F; --accent-strong:#B56A16; --accent-soft:#F3DFB8; --accent-ink:#FFFFFF;
  --secondary:#3F6B4A; --secondary-soft:#DCEADB;
  --danger:#B4472F; --danger-soft:#F5DAD2;
  --success:#3F6B4A; --success-soft:#DCEADB;
  --warning:#C9791F; --warning-soft:#F3DFB8;
  --info:#3B6E8F; --info-soft:#D9E7EE;
  --shadow: 0 1px 2px rgba(35,41,31,0.06), 0 10px 24px -16px rgba(35,41,31,0.3);
}
.nestlink-root[data-theme='dark'] {
  --bg:#12181A; --surface:#1B2225; --surface-alt:#212A2D; --border:#2E3A3D;
  --text:#EDEAE1; --text-muted:#9BA69E;
  --accent:#E7A34C; --accent-strong:#F0B565; --accent-soft:#3A2E19; --accent-ink:#1B140A;
  --secondary:#7FA37A; --secondary-soft:#233029;
  --danger:#E2735A; --danger-soft:#3A2420;
  --success:#7FA37A; --success-soft:#233029;
  --warning:#E7A34C; --warning-soft:#3A2E19;
  --info:#7AAFCB; --info-soft:#1E2E36;
  --shadow: 0 1px 2px rgba(0,0,0,0.35), 0 10px 24px -16px rgba(0,0,0,0.65);
}

.nestlink-root h1, .nestlink-root h2, .nestlink-root h3 { font-family: var(--font-display); margin: 0; font-weight: 600; }
.nestlink-root p { margin: 0; line-height: 1.5; }
.nestlink-root .text-muted { color: var(--text-muted); font-size: 0.9rem; }
.nestlink-root button { font-family: inherit; cursor: pointer; }
.nestlink-root input, .nestlink-root select, .nestlink-root textarea { font-family: inherit; }
.nestlink-root :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

/* ---- Login ---- */
.login-screen { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; position: relative; }
.login-theme-toggle { position: absolute; top: 20px; right: 20px; z-index: 5; }
.login-visual {
  background: var(--surface-alt); display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 40px; text-align: center; gap: 6px; border-right: 1px solid var(--border);
}
.skyline-svg { width: 220px; height: auto; fill: var(--secondary); margin-bottom: 12px; }
.skyline-svg .lamp-dot { fill: var(--accent); filter: drop-shadow(0 0 6px var(--accent)); }
.login-visual h2 { font-size: 2rem; color: var(--text); }
.login-visual p { color: var(--text-muted); max-width: 280px; }
.login-panel { display: flex; align-items: center; justify-content: center; padding: 40px; }
.login-form { width: 100%; max-width: 360px; display: flex; flex-direction: column; gap: 16px; }
.login-form h1 { font-size: 1.9rem; }
.login-submit { width: 100%; justify-content: center; padding: 12px; font-size: 1rem; }
.login-note { font-size: 0.8rem; color: var(--text-muted); }
.input-error { border-color: var(--danger); }
.login-error { font-size: 0.85rem; color: var(--danger); margin-top: -6px; }
.form-error { font-size: 0.85rem; color: var(--danger); }

/* ---- App shell ---- */
.app-shell { display: grid; grid-template-columns: 240px 1fr; min-height: 100vh; }
.app-main { display: flex; flex-direction: column; min-height: 100vh; }
.sidebar {
  background: var(--surface); border-right: 1px solid var(--border);
  display: flex; flex-direction: column; padding: 20px 14px; gap: 4px; position: sticky; top: 0; height: 100vh;
}
.sidebar-brand { display: flex; align-items: center; gap: 10px; padding: 6px 10px 22px; }
.brand-mark {
  width: 32px; height: 32px; border-radius: var(--radius-s); background: var(--accent); color: var(--accent-ink);
  display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700;
}
.brand-word { font-family: var(--font-display); font-size: 1.2rem; font-weight: 600; }
.nav-list { display: flex; flex-direction: column; gap: 2px; flex: 1; overflow-y: auto; }
.nav-item {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: none; background: transparent;
  border-radius: var(--radius-s); color: var(--text-muted); font-size: 0.92rem; font-weight: 500; text-align: left;
  border-left: 3px solid transparent;
}
.nav-item:hover { background: var(--surface-alt); color: var(--text); }
.nav-item-active { background: var(--accent-soft); color: var(--accent-strong); border-left: 3px solid var(--accent); }
.sidebar-footer { font-size: 0.72rem; color: var(--text-muted); padding: 10px; border-top: 1px solid var(--border); margin-top: 8px; }
.sidebar-scrim { display: none; border: 0; padding: 0; }

.topbar {
  display: flex; align-items: center; gap: 14px; padding: 16px 28px; border-bottom: 1px solid var(--border);
  background: var(--bg); position: sticky; top: 0; z-index: 4;
}
.topbar-title { font-family: var(--font-display); font-size: 1.15rem; font-weight: 600; flex: 1; }
.topbar-right { display: flex; align-items: center; gap: 10px; }
.user-chip { display: inline-flex; align-items: center; gap: 6px; font-size: 0.85rem; color: var(--text-muted); background: var(--surface-alt); padding: 6px 12px; border-radius: var(--radius-l); }
.menu-btn { display: none; }
.icon-btn {
  border: 1px solid var(--border); background: var(--surface); color: var(--text); border-radius: var(--radius-s);
  width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
}
.icon-btn:hover { background: var(--surface-alt); }

.content { padding: clamp(20px, 2vw, 36px); flex: 1; }
.page { display: flex; flex-direction: column; gap: 18px; width: 100%; max-width: 1440px; }

/* ---- Page header / shared bits ---- */
.page-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.page-header h1 { display: flex; align-items: center; gap: 8px; font-size: 1.5rem; }
.page-header p { color: var(--text-muted); margin-top: 4px; max-width: 60ch; }

.chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { padding: 7px 14px; border-radius: var(--radius-l); border: 1px solid var(--border); background: var(--surface); color: var(--text-muted); font-size: 0.85rem; font-weight: 500; }
.chip-active { background: var(--accent-soft); color: var(--accent-strong); border-color: var(--accent); }

.btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: var(--radius-s); font-size: 0.9rem; font-weight: 600; border: 1px solid transparent; white-space: nowrap; }
.btn-primary { background: var(--accent); color: var(--accent-ink); }
.btn-primary:hover { background: var(--accent-strong); }
.btn-ghost { background: transparent; border-color: var(--border); color: var(--text); }
.btn-ghost:hover { background: var(--surface-alt); }
.btn:disabled { opacity: 0.5; cursor: default; }
.ml { margin-left: 6px; }

.badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: var(--radius-l); font-size: 0.75rem; font-weight: 600; width: fit-content; }
.badge-default { background: var(--surface-alt); color: var(--text-muted); }
.badge-success { background: var(--success-soft); color: var(--success); }
.badge-warning { background: var(--warning-soft); color: var(--warning); }
.badge-danger { background: var(--danger-soft); color: var(--danger); }
.badge-info { background: var(--info-soft); color: var(--info); }

.field { display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; }
.field-label { font-weight: 600; color: var(--text-muted); }
.input {
  padding: 10px 12px; border-radius: var(--radius-s); border: 1px solid var(--border); background: var(--surface);
  color: var(--text); font-size: 0.92rem; width: 100%;
}
.textarea { min-height: 70px; resize: vertical; }

.add-panel { background: var(--surface-alt); border: 1px solid var(--border); border-radius: var(--radius-m); padding: 18px; display: flex; flex-direction: column; gap: 14px; max-width: 460px; }

.empty-state { border: 1px dashed var(--border); border-radius: var(--radius-m); padding: 32px; text-align: center; color: var(--text-muted); }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px; }

.board-list, .ticket-list { display: flex; flex-direction: column; gap: 10px; }

.row-card { display: flex; gap: 12px; align-items: flex-start; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-m); padding: 14px 16px; }
.row-card-icon { width: 32px; height: 32px; border-radius: var(--radius-s); background: var(--surface-alt); color: var(--secondary); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.row-card-body { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.row-card-body h3 { font-size: 1rem; }

.vote-btn { display: flex; flex-direction: column; align-items: center; gap: 2px; background: var(--surface-alt); border: 1px solid var(--border); border-radius: var(--radius-s); padding: 8px 10px; color: var(--text-muted); font-weight: 700; font-size: 0.85rem; }
.vote-btn:not(:disabled):hover { color: var(--accent); border-color: var(--accent); }

.ticket { background: var(--surface); border: 1px solid var(--border); border-left: 4px solid var(--border); border-radius: var(--radius-m); padding: 14px 16px; }
.ticket-open { border-left-color: var(--warning); }
.ticket-assigned, .ticket-in-progress { border-left-color: var(--info); }
.ticket-completed { border-left-color: var(--success); }
.ticket-main { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; }
.ticket-main h3 { font-size: 1rem; margin-bottom: 3px; }
.ticket-actions { margin-top: 10px; }
.rate-row { display: flex; align-items: center; gap: 4px; }
.star-btn { background: none; border: none; color: var(--accent); display: flex; padding: 2px; }
.star-static { color: var(--accent); }

.service-card, .market-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-m); padding: 16px; display: flex; flex-direction: column; gap: 8px; position: relative; }
.phone-link { display: inline-flex; align-items: center; gap: 6px; color: var(--secondary); font-size: 0.88rem; text-decoration: none; width: fit-content; }
.rating-row { display: flex; align-items: center; gap: 3px; color: var(--accent); }
.review-line { font-size: 0.85rem; color: var(--text-muted); }
.review-form { display: flex; flex-direction: column; gap: 8px; padding-top: 6px; border-top: 1px solid var(--border); }
.star-picker { display: flex; gap: 2px; color: var(--accent); }

.price-tag { position: absolute; top: 14px; right: 14px; background: var(--accent); color: var(--accent-ink); font-weight: 700; font-size: 0.85rem; padding: 4px 10px; border-radius: var(--radius-s); }

/* ---- Dashboard ---- */
.hero { padding: 4px 0 6px; }
.hero-eyebrow { color: var(--text-muted); font-size: 0.85rem; margin-bottom: 6px; }
.hero h1 { font-size: 2.1rem; }
.hero-sub { color: var(--text-muted); margin-top: 6px; }

.stat-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.stat-chip { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-m); padding: 14px 18px; min-width: 0; color: var(--secondary); }
.stat-value { font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--text); }
.stat-label { font-size: 0.8rem; color: var(--text-muted); }

.dash-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 20px; align-items: start; }
.notice-board h2, .side-card h2 { display: flex; align-items: center; gap: 8px; font-size: 1.05rem; margin-bottom: 12px; }
.notice-stack { display: flex; flex-direction: column; gap: 14px; }
.notice-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-s); padding: 16px; box-shadow: var(--shadow); position: relative; }
.notice-pin { position: absolute; top: -6px; left: 50%; transform: translateX(-50%); width: 12px; height: 12px; border-radius: 50%; background: var(--accent); }
.notice-card h3 { font-size: 1rem; margin-bottom: 6px; }
.notice-card p { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 8px; }
.notice-date { font-size: 0.75rem; color: var(--text-muted); }

.dash-side { display: flex; flex-direction: column; gap: 18px; }
.side-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-m); padding: 16px; }
.event-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.event-list li { display: flex; gap: 12px; align-items: flex-start; font-size: 0.9rem; }
.event-date { background: var(--secondary-soft); color: var(--secondary); font-weight: 700; font-size: 0.75rem; padding: 4px 8px; border-radius: var(--radius-s); flex-shrink: 0; }

.poll-q { margin-bottom: 10px; }
.poll-option { position: relative; overflow: hidden; width: 100%; text-align: left; background: var(--surface-alt); border: 1px solid var(--border); border-radius: var(--radius-s); padding: 9px 12px; margin-bottom: 6px; font-size: 0.88rem; display: flex; justify-content: space-between; }
.poll-option::before { content: ''; position: absolute; inset: 0; width: var(--pct, 0%); background: var(--accent-soft); z-index: 0; }
.poll-option span { position: relative; z-index: 1; }
.poll-thanks { font-size: 0.8rem; color: var(--secondary); margin-top: 4px; }

/* ---- Responsive ---- */
@media (max-width: 900px) {
  .login-screen { grid-template-columns: 1fr; }
  .login-visual { display: none; }
  .app-shell { grid-template-columns: 1fr; }
  .sidebar { position: fixed; left: 0; top: 0; width: 240px; transform: translateX(-100%); transition: transform 0.2s ease; z-index: 20; }
  .sidebar-open { transform: translateX(0); }
  .sidebar-scrim { display: block; position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 15; }
  .menu-btn { display: flex; }
  .dash-grid { grid-template-columns: 1fr; }
  .content { padding: 20px; }
}
@media (max-width: 560px) {
  .stat-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .topbar { padding: 14px 16px; }
  .user-chip { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .nestlink-root * { transition: none !important; animation: none !important; }
}
`;

function GlobalStyles() {
  return <style>{STYLES}</style>;
}

/* ------------------------------------------------------------------ */
/*  Error boundary — shows a message instead of a blank screen         */
/* ------------------------------------------------------------------ */

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error('NestLink crashed:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, fontFamily: 'system-ui, -apple-system, sans-serif', padding: 24, textAlign: 'center', background: '#F2F3EC', color: '#23291F' }}>
          <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Something went wrong</h2>
          <p style={{ color: '#6B7161', maxWidth: 360, margin: 0 }}>NestLink hit an unexpected error. Reloading usually fixes it.</p>
          <button
            onClick={() => window.location.reload()}
            style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: '#C9791F', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function NestLinkApp() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [poll, setPoll] = useState({ ...SEED_POLL, voted: false });
  const [maintenance, setMaintenance] = useState(SEED_MAINTENANCE);
  const [services, setServices] = useState(SEED_SERVICES);
  const [places, setPlaces] = useState(SEED_PLACES);
  const [visitors, setVisitors] = useState(SEED_VISITORS);
  const [lostFound, setLostFound] = useState(SEED_LOSTFOUND);
  const [listings, setListings] = useState(SEED_MARKET);
  const [helpRequests, setHelpRequests] = useState(SEED_HELP);
  const [pets, setPets] = useState(SEED_PETS);
  const [safety, setSafety] = useState(SEED_SAFETY);

  useEffect(() => {
    const currentPage = NAV.find((item) => item.id === page);
    document.title = user ? `${currentPage?.label || 'NestLink'} | NestLink` : 'NestLink | Community living';
  }, [page, user]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileOpen]);

  function toggleTheme() {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }

  function handlePollVote(idx) {
    setPoll((p) => (p.voted ? p : { ...p, voted: true, options: p.options.map((o, i) => (i === idx ? { ...o, votes: o.votes + 1 } : o)) }));
  }

  const stats = useMemo(() => ({
    maintenanceOpen: maintenance.filter((m) => m.status !== 'Completed').length,
    upcomingEvents: SEED_EVENTS.length,
    marketplaceCount: listings.length,
    helpOpen: helpRequests.length,
  }), [maintenance, listings, helpRequests]);

  function renderPage() {
    switch (page) {
      case 'dashboard': return <Dashboard user={user} notices={SEED_NOTICES} events={SEED_EVENTS} poll={poll} onVote={handlePollVote} stats={stats} onNavigate={setPage} />;
      case 'maintenance': return <Maintenance user={user} requests={maintenance} setRequests={setMaintenance} />;
      case 'services': return <Services user={user} services={services} setServices={setServices} />;
      case 'nearby': return <NearbyPlaces user={user} places={places} setPlaces={setPlaces} />;
      case 'visitors': return <Visitors user={user} log={visitors} setLog={setVisitors} />;
      case 'lostfound': return <LostFound user={user} items={lostFound} setItems={setLostFound} />;
      case 'marketplace': return <Marketplace user={user} listings={listings} setListings={setListings} />;
      case 'help': return <CommunityHelp user={user} items={helpRequests} setItems={setHelpRequests} />;
      case 'pets': return <PetCommunity user={user} items={pets} setItems={setPets} />;
      case 'safety': return <SafetyReports user={user} items={safety} setItems={setSafety} />;
      default: return null;
    }
  }

  return (
    <ErrorBoundary>
      <div className="nestlink-root" data-theme={theme}>
        <GlobalStyles />
        {!user ? (
          <LoginScreen theme={theme} onToggleTheme={toggleTheme} onLogin={setUser} />
        ) : (
          <div className="app-shell">
            <Sidebar page={page} onNavigate={setPage} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
            <div className="app-main">
              <TopBar user={user} page={page} theme={theme} onToggleTheme={toggleTheme} onMenu={() => setMobileOpen(true)} onLogout={() => setUser(null)} />
              <main className="content">{renderPage()}</main>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
