import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { docs, docSections, links } from './handbook';
import { pages, route } from './navigation';
import type { Plan } from './model';

const staticEntries = [...pages.map(page => ({ title: page.title, meta: page.group, body: page.description, href: route(page.id) })), ...Object.entries(docs).flatMap(([id, source]) => docSections(source).map(section => ({ title: section.label || pages.find(page => page.id === id)!.title, meta: pages.find(page => page.id === id)!.title, body: section.body, href: route(id, section.id) }))), ...links.map(([meta, title]) => ({ title, meta: `Resources · ${meta}`, body: '', href: route('resources') }))];

export default function SearchPanel({ plan, autoFocus, close }: { plan: Plan; autoFocus: boolean; close: () => void }) {
  const [query, setQuery] = useState('');
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { if (autoFocus) field.current?.focus(); }, [autoFocus]);
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return staticEntries.slice(0, 8);
    const entries = [...staticEntries, ...plan.tasks.map(task => ({ title: task.title, body: task.notes, meta: 'Roadmap task', href: route('roadmap', `phase-${task.phase}`) })), ...plan.shopping.map(item => ({ title: item.name, body: `${item.notes} ${item.category}`, meta: 'Shopping list', href: route('shopping') })), ...plan.services.map(service => ({ title: service.name, body: `${service.stack} ${service.description}`, meta: 'Service registry', href: route('services') })), { title: plan.hardware.laptop, body: `${plan.hardware.cpu} ${plan.hardware.os}`, meta: 'Local inventory', href: route('hardware', 'inventory-editor') }];
    return entries.map(entry => ({ ...entry, score: terms.reduce((sum, term) => { const title = entry.title.toLowerCase(); if (title.includes(term)) return sum + 5; return `${entry.meta} ${entry.body}`.toLowerCase().includes(term) ? sum + 1 : sum - 1000; }, 0) })).filter(result => result.score > 0).sort((left, right) => right.score - left.score).slice(0, 30);
  }, [query, plan]);
  return <><label className="dialog-search"><Search size={19}/><input ref={field} aria-label="Search across the plan" placeholder="Search pages, commands, services, and tasks…" value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && results[0]) { window.location.hash = results[0].href; close(); } }}/></label><div className="search-results" aria-label="Search results">{results.map((result, index) => <a href={result.href} key={`${result.href}-${index}`} onClick={close}><span><strong>{result.title}</strong><small>{result.meta}</small></span><ArrowUpRight size={16}/></a>)}{!results.length && <p className="empty">No results. Try “backup”, “PostgreSQL”, or a command name.</p>}</div></>;
}
