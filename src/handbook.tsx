import { ArrowUpRight } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { ArchitectureCard, FlowDiagram, flows } from './diagrams';
import { CopyButton } from './components';
import { route } from './navigation';

const modules = import.meta.glob<string>('./content/*.md', { eager: true, query: '?raw', import: 'default' });
export const docs = Object.fromEntries(Object.entries(modules).map(([filename, text]) => [filename.split('/').at(-1)!.replace('.md',''), text]));
export const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function docSections(source: string) {
  const lines = source.split('\n');
  const sections: { label: string; id: string; body: string; main: boolean }[] = [];
  let fenced = false;
  const seen = new Map<string, number>();
  for (const line of lines) {
    if (line.startsWith('```')) fenced = !fenced;
    const match = !fenced && line.match(/^(#{2,3}) (.+)$/);
    if (match) {
      const label = match[2];
      const base = slug(label);
      const index = (seen.get(base) ?? 0) + 1;
      seen.set(base, index);
      sections.push({ label, id: index > 1 ? `${base}-${index}` : base, body: '', main: match[1] === '##' });
    } else if (sections.length) sections[sections.length - 1].body += `${line}\n`;
    else if (line.trim()) {
      sections.push({ label: '', id: 'guide-intro', body: `${line}\n`, main: false });
    }
  }
  return sections;
}

export const links = [
  ['Remote development', 'T3 Code', 'https://github.com/pingdotgg/t3code'], ['Remote development', 'Claude Code', 'https://code.claude.com/docs/en/overview'], ['Remote development', 'OpenAI Codex', 'https://developers.openai.com/codex/'], ['Remote development', 'GitHub CLI', 'https://cli.github.com/manual/'], ['Remote development', 'Moonlight', 'https://moonlight-stream.org/'], ['Remote development', 'Sunshine', 'https://docs.lizardbyte.dev/projects/sunshine/latest/'], ['Remote development', 'Sunshine releases', 'https://github.com/LizardByte/Sunshine/releases'],
  ['Host & networking', 'Windows Subsystem for Linux', 'https://learn.microsoft.com/windows/wsl/'], ['Host & networking', 'Ubuntu Desktop download', 'https://ubuntu.com/download/desktop'], ['Host & networking', 'Install Ubuntu Desktop tutorial', 'https://ubuntu.com/tutorials/install-ubuntu-desktop'], ['Host & networking', 'Ubuntu Server', 'https://documentation.ubuntu.com/server/'], ['Host & networking', 'Tailscale', 'https://tailscale.com/kb'], ['Host & networking', 'Cloudflare Tunnel', 'https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/'], ['Host & networking', 'Caddy', 'https://caddyserver.com/docs/'],
  ['Containers & deploy', 'Docker Engine', 'https://docs.docker.com/engine/'], ['Containers & deploy', 'Docker Compose', 'https://docs.docker.com/compose/'], ['Containers & deploy', 'GitHub Actions', 'https://docs.github.com/actions'], ['Containers & deploy', 'GitHub Pages', 'https://docs.github.com/pages'], ['Containers & deploy', 'Portainer', 'https://docs.portainer.io/'],
  ['Data & recovery', 'PostgreSQL', 'https://www.postgresql.org/docs/'], ['Data & recovery', 'Redis', 'https://redis.io/docs/latest/'], ['Data & recovery', 'Restic', 'https://restic.readthedocs.io/'], ['Data & recovery', 'Kopia', 'https://kopia.io/docs/'],
  ['Observability', 'Uptime Kuma', 'https://github.com/louislam/uptime-kuma'], ['Observability', 'Beszel', 'https://beszel.dev/'], ['Observability', 'Homepage', 'https://gethomepage.dev/'], ['Observability', 'smartmontools', 'https://www.smartmontools.org/'], ['Observability', 'Libre Hardware Monitor', 'https://github.com/LibreHardwareMonitor/LibreHardwareMonitor'], ['Observability', 'CrystalDiskInfo', 'https://crystalmark.info/en/software/crystaldiskinfo/'], ['Observability', 'Grafana', 'https://grafana.com/docs/'], ['Observability', 'Prometheus', 'https://prometheus.io/docs/'], ['Observability', 'ntfy', 'https://docs.ntfy.sh/'],
] as const;
export function Resources() {
  return <div className="resources-grid">{[...new Set(links.map(link => link[0]))].map(group => <section className="panel padded" key={group}><h2>{group}</h2><div className="resource-list">{links.filter(link => link[0] === group).map(([, title, url]) => <a key={url} href={url} target="_blank" rel="noreferrer">{title}<ArrowUpRight size={16}/></a>)}</div></section>)}</div>;
}

export function Handbook({ id }: { id: string }) {
  const sections = docSections(docs[id] ?? '');
  if (!sections.length) return null;
  return <div className="handbook tool-stack">
    {id === 'architecture' && <ArchitectureCard detail/>}
    {(flows[id] ?? []).map(flow => <FlowDiagram key={flow.title} flow={flow}/>)}
    <div className="handbook-layout"><article className="panel prose">
      {sections.map(section => <section key={section.id} id={section.id}>{section.label && (section.main ? <h2>{section.label}</h2> : <h3>{section.label}</h3>)}<Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={{
        table: ({ children }) => <div className="table-scroll" tabIndex={0} aria-label="Scrollable reference table"><table>{children}</table></div>,
        pre: ({ children, node }) => {
          const raw = node?.children.flatMap(function walk(child): string[] { return child.type === 'text' ? [child.value] : 'children' in child ? child.children.flatMap(walk) : []; }).join('') ?? '';
          return <div className="code-shell"><div className="code-heading"><span>{section.label || 'Example'}</span><CopyButton value={raw}/></div><pre>{children}</pre></div>;
        },
      }}>{section.body}</Markdown></section>)}
    </article><aside className="toc" aria-label="On this page"><div className="kicker">ON THIS PAGE</div>{sections.filter(section => section.main || id === 'runbooks').filter(section => section.label).map(section => <a key={section.id} href={route(id, section.id)}>{section.label}</a>)}</aside></div>
  </div>;
}
