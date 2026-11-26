import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ChevronRight, Database, Download, HardDrive, Menu, PanelLeftClose, PanelLeftOpen, RotateCcw, Search, Server, Upload, X } from 'lucide-react';
import { Dashboard } from './dashboard';
import { download } from './components';
import { groups, pages, route } from './navigation';
import { defaults, importPlan, storageKey } from './model';
import type { EditPlan, Plan } from './model';
import './style.css';

const Handbook = lazy(() => import('./handbook').then(module => ({ default: module.Handbook })));
const Resources = lazy(() => import('./handbook').then(module => ({ default: module.Resources })));
const SearchPanel = lazy(() => import('./search'));
const Hardware = lazy(() => import('./planners').then(module => ({ default: module.Hardware })));
const StoragePlanner = lazy(() => import('./planners').then(module => ({ default: module.StoragePlanner })));
const CostCalculator = lazy(() => import('./cost'));
const Roadmap = lazy(() => import('./lists').then(module => ({ default: module.Roadmap })));
const Shopping = lazy(() => import('./lists').then(module => ({ default: module.Shopping })));
const Services = lazy(() => import('./lists').then(module => ({ default: module.Services })));
const ThermalLog = lazy(() => import('./lists').then(module => ({ default: module.ThermalLog })));

function readRoute() {
  const [page, section] = window.location.hash.replace(/^#\/?/, '').split('/');
  let anchor = '';
  try { anchor = section ? decodeURIComponent(section) : ''; } catch { /* ignore malformed hash */ }
  return { page: pages.find(entry => entry.id === page) ?? pages[0], anchor };
}

function readPlan(): { plan: Plan; error: string } {
  try {
    const raw = localStorage.getItem(storageKey);
    return { plan: raw ? importPlan(raw) : defaults(), error: '' };
  } catch { return { plan: defaults(), error: 'Saved data could not be loaded. Showing defaults; storage will not be overwritten until you change the plan.' }; }
}

function Dialog({ children, onClose, title }: { children: ReactNode; onClose: () => void; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  return <dialog ref={dialog} className="dialog" aria-label={title} onClose={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}><div className="dialog-inner"><div className="split"><h2>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X/></button></div>{children}</div></dialog>;
}

function App() {
  const [saved, setSaved] = useState(readPlan);
  const plan = saved.plan;
  const [location, setLocation] = useState(readRoute);
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [dialog, setDialog] = useState<'search' | 'data' | null>(null);
  const [message, setMessage] = useState('');
  const [candidate, setCandidate] = useState<Plan | null>(null);
  const [dirty, setDirty] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [searchFocus, setSearchFocus] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLElement>(null);

  const edit: EditPlan = update => { setSaved(previous => ({ plan: update(previous.plan), error: '' })); setDirty(true); };
  useEffect(() => {
    if (!dirty) return;
    try { localStorage.setItem(storageKey, JSON.stringify(plan)); setStorageError(''); }
    catch { setStorageError('Browser storage is unavailable or full. Export a backup before closing this page.'); }
  }, [plan, dirty]);
  useEffect(() => {
    const changed = () => { setLocation(readRoute()); setDrawer(false); };
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setDialog('search'); setSearchFocus(true); }
      if (event.key === 'Escape') setDrawer(false);
    };
    window.addEventListener('hashchange', changed);
    window.addEventListener('keydown', shortcut);
    return () => { window.removeEventListener('hashchange', changed); window.removeEventListener('keydown', shortcut); };
  }, []);
  useEffect(() => {
    document.title = `${location.page.title} · ClosetOps`;
    if (!location.anchor) { window.scrollTo(0, 0); return; }
    const seek = () => { const element = document.getElementById(location.anchor); if (!element) return false; element.scrollIntoView({ block: 'start' }); return true; };
    if (seek()) return;
    const observer = new MutationObserver(() => { if (seek()) observer.disconnect(); });
    if (top.current) observer.observe(top.current, { childList: true, subtree: true });
    const deadline = setTimeout(() => observer.disconnect(), 3500);
    return () => { clearTimeout(deadline); observer.disconnect(); };
  }, [location]);

  const page = location.page;
  const close = () => { setDialog(null); setMessage(''); setCandidate(null); setSearchFocus(false); };
  const openSearch = () => { setDialog('search'); setSearchFocus(true); };
  const tool = (() => { switch (page.id) {
    case 'overview': return <Dashboard plan={plan} edit={edit}/>;
    case 'hardware': return <><Hardware plan={plan} edit={edit}/><Handbook id={page.id}/></>;
    case 'storage': return <><StoragePlanner plan={plan} edit={edit}/><Handbook id={page.id}/></>;
    case 'roadmap': return <Roadmap plan={plan} edit={edit}/>;
    case 'shopping': return <Shopping plan={plan} edit={edit}/>;
    case 'services': return <Services plan={plan} edit={edit}/>;
    case 'thermal': return <ThermalLog plan={plan} edit={edit}/>;
    case 'cost': return <CostCalculator plan={plan} edit={edit}/>;
    case 'resources': return <Resources/>;
    default: return <Handbook id={page.id}/>;
  } })();

  return <div className={`shell${collapsed ? ' collapsed' : ''}${drawer ? ' drawer-open' : ''}`}>
    <a className="skip" href="#main-content" onClick={event => { event.preventDefault(); top.current?.focus(); }}>Skip to content</a>
    {drawer && <button className="scrim" aria-label="Close navigation" onClick={() => setDrawer(false)}/>}
    <aside className="sidebar" id="site-navigation"><div className="brand-row"><a className="brand" href={route('overview')} onClick={() => setDrawer(false)}><span className="brand-mark"><Server size={19}/></span><span><strong>ClosetOps<span>.</span></strong><small>HOME LAB HANDBOOK</small></span></a><button className="icon-button drawer-close" aria-label="Close menu" onClick={() => setDrawer(false)}><X/></button></div>
      <div className="nav-area"><nav aria-label="Sections">{groups.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.pages.map(entry => <a className={`nav-link${page.id === entry.id ? ' active' : ''}`} key={entry.id} href={route(entry.id)} title={entry.title} aria-current={page.id === entry.id ? 'page' : undefined} onClick={() => setDrawer(false)}><entry.Icon size={16}/><span>{entry.title}</span></a>)}</div>)}</nav></div>
      <div className="side-footer"><button className="data-button" title="Manage planning data" onClick={() => setDialog('data')}><span className="data-icon"><Database size={15}/></span><span><strong>Planning data</strong><small>Stored on this device</small></span><ChevronRight size={14}/></button></div>
    </aside>
    <div className="workspace"><header className="topbar"><div className="top-left"><button className="icon-button mobile-menu" aria-label="Open navigation" aria-expanded={drawer} aria-controls="site-navigation" onClick={() => setDrawer(!drawer)}><Menu/></button><button className="icon-button collapse-button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen/> : <PanelLeftClose/>}</button><div className="crumb"><span>{page.group}</span><ChevronRight size={14}/><strong>{page.title}</strong></div></div><div className="top-right"><button className="search-button" aria-label="Search handbook" onClick={openSearch}><Search size={16}/><span>Search handbook…</span><kbd>Ctrl K</kbd></button><span className="local-badge"><span/> LOCAL PLAN</span></div></header>
      <main id="main-content" ref={top} tabIndex={-1} className="main-content">
        {(saved.error || storageError) && <p className="banner" role="status">{storageError || saved.error}</p>}
        {page.id !== 'overview' && <div className="page-head"><div className="kicker"><page.Icon/>{page.group.toUpperCase()}</div><h1>{page.title}</h1><p>{page.description}</p></div>}
        <Suspense fallback={<p className="empty">Opening {page.title.toLowerCase()}…</p>}><div className="page-body" key={page.id}>{tool}</div></Suspense>
        <footer className="main-footer"><span><HardDrive size={14}/> ClosetOps · Home lab handbook</span><span>Planning only · no server connection</span></footer>
      </main>
    </div>
    {dialog === 'search' && <Dialog title="Search handbook" onClose={close}><Suspense fallback={<p>Opening search…</p>}><SearchPanel plan={plan} autoFocus={searchFocus} close={close}/></Suspense></Dialog>}
    {dialog === 'data' && <Dialog title="Planning data" onClose={close}><p>Edits stay in this browser and are never sent to a server. Use JSON to keep a backup or move your plan to another device. Treat exports as private.</p><div className="toolbar"><button className="button primary" onClick={() => download('closetops-plan.json', JSON.stringify(plan, null, 2))}><Download/> Export JSON</button><button className="button" onClick={() => fileInput.current?.click()}><Upload/> Import JSON</button><button className="button danger" onClick={() => { if (confirm('Reset hardware, tools, and all progress to defaults? Export first if you need a backup.')) { setCandidate(null); edit(() => defaults()); setMessage('Planning data reset to defaults.'); } }}><RotateCcw/> Reset all data</button></div><input type="file" hidden ref={fileInput} accept=".json,application/json" onChange={async event => {
      const file = event.target.files?.[0]; event.target.value = '';
      if (!file) return;
      setCandidate(null);
      try { if (file.size > 3_000_000) throw new Error('This export is too large.'); setCandidate(importPlan(await file.text())); setMessage('Valid export. Applying it will replace the current plan.'); }
      catch (error) { setMessage(error instanceof Error ? error.message : 'The file could not be read.'); }
    }}/>{message && <p role="status" className="banner">{message}</p>}{candidate && <button className="button primary" onClick={() => { edit(() => candidate); setCandidate(null); setMessage('Planning data imported.'); }}>Replace current plan <ArrowRight/></button>}</Dialog>}
  </div>;
}

createRoot(document.getElementById('root')!).render(<App/>);
