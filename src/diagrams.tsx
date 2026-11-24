import { Activity, ArrowUpRight, Boxes, Cloud, Database, Globe2, HardDrive, Laptop, LockKeyhole, Network, Smartphone } from 'lucide-react';
import { route } from './navigation';

export function Topology() {
  return <div className="topology" role="img" aria-label="Private devices connect through Tailscale into the Ubuntu host. Optional public apps have their own tunnel. Services use separate storage and backups.">
    <div className="topo-label"><span>INGRESS</span><span>PRIMARY HOST</span><span>SERVICE LAYER</span></div>
    <div className="topo-body">
      <div className="topo-stack"><div className="topo-node"><Smartphone/><div><strong>Remote devices</strong><small>Tailscale · private</small></div></div><div className="topo-node alt"><Globe2/><div><strong>Public clients</strong><small>Tunnel · optional</small></div></div></div>
      <div className="topo-wire" aria-hidden="true"><svg viewBox="0 0 50 144" preserveAspectRatio="none"><path d="M0 34H20Q26 34 26 40V66Q26 72 32 72H50"/><path className="alt-wire" d="M0 110H18Q24 110 24 104V78Q24 72 30 72H50"/></svg></div>
      <div className="topo-host"><Laptop/><strong>Home server</strong><small>Ubuntu Desktop LTS</small><span>DOCKER HOST</span></div>
      <div className="topo-wire" aria-hidden="true"><svg viewBox="0 0 50 144" preserveAspectRatio="none"><path d="M0 72H22Q28 72 28 66V38Q28 32 34 32H50M0 72H50M0 72H22Q28 72 28 78V106Q28 112 34 112H50"/></svg></div>
      <div className="topo-stack"><div className="topo-node compact"><Boxes/><strong>Apps & APIs</strong></div><div className="topo-node compact"><Database/><strong>Databases</strong></div><div className="topo-node compact"><HardDrive/><strong>Storage & backups</strong></div></div>
    </div>
  </div>;
}

type Flow = { title: string; description: string; steps: [string, string][] };
export const flows: Record<string, Flow[]> = {
  closet: [
    { title: 'Closet elevation', description: 'Keep heat-producing equipment and moving air above the floor.', steps: [['Upper zone', 'Temperature sensor'], ['Desk surface', 'Monitor · raised laptop'], ['Lower shelf', 'Dock · drives · UPS']] },
    { title: 'Laptop workstation', description: 'Keep intake and exhaust unobstructed, with room to disconnect and replace accessories.', steps: [['Laptop on stand', 'Clear bottom vents'], ['Powered dock', 'Ethernet · peripherals'], ['USB storage', 'Supported cables · airflow']] },
  ],
  cooling: [{ title: 'Airflow and ventilation', description: 'Start with passive clearance. Add forced ventilation only if measured heat warrants it.', steps: [['Cool air intake', 'Lower opening'], ['Around laptop', 'Raised stand · clear vents'], ['Warm air exits', 'Upper gap or approved fan']] }],
  power: [{ title: 'Power distribution', description: 'Size battery-backed loads against the UPS watt rating and vendor runtime curve.', steps: [['Wall outlet', 'Grounded circuit'], ['UPS', 'USB shutdown signal'], ['Critical loads', 'Host · router · data drive']] }],
  networking: [
    { title: 'Private network topology', description: 'The management plane is accessible from approved devices, not the public Internet.', steps: [['Phone / laptop', 'Approved tailnet device'], ['Private overlay', 'Identity + policies'], ['Ubuntu host', 'Ethernet to LAN router']] },
    { title: 'Public vs. private paths', description: 'Only explicitly selected HTTP apps go through public ingress. Databases and admin tools stay private.', steps: [['Public client', 'Public app hostname'], ['Named tunnel', 'Selected HTTP route'], ['App only', 'No management access']] },
  ],
  remote: [{ title: 'Phone-to-worktree workflow', description: 'Review edits and diffs on the phone; builds and test processes execute on the host.', steps: [['Phone', 'Connect to tailnet'], ['T3 Code session', 'Select a repository'], ['Git worktree', 'Run tests · review diff'], ['Pull request', 'Push reviewed changes']] },
    { title: 'Moonlight remote desktop', description: 'Use the full desktop when a task needs a GUI. Streaming stays inside the private tailnet and is never port-forwarded.', steps: [['Moonlight client', 'Phone or laptop'], ['Tailscale', 'Encrypted tailnet path'], ['Sunshine host', 'Ubuntu desktop session'], ['Display + encoder', 'Monitor or dummy plug']] }],
  backend: [
    { title: 'Docker network boundaries', description: 'The API is the only bridge between proxy and data networks.', steps: [['Reverse proxy', 'Ingress network'], ['API', 'Ingress + internal'], ['Postgres / Redis', 'Internal only']] },
    { title: 'Deployment pipeline', description: 'Keep deploy credentials scoped and retain a known-good image digest for rollback.', steps: [['Pull request', 'Tests and checks'], ['Main branch', 'Build immutable image'], ['Registry', 'Versioned artifact'], ['Deploy', 'Smoke test · rollback']] },
  ],
  databases: [{ title: 'Database isolation', description: 'Use separate application roles and databases; administer through a private connection.', steps: [['Application role', 'Limited privileges'], ['Database', 'Internal network'], ['Native dump', 'Test on clean instance']] }],
  storage: [{ title: 'Independent backup layers', description: 'A backup protects against a different failure only when it is independent of the primary.', steps: [['Working data', 'SSD / primary HDD'], ['Versioned backup', 'Independent disk'], ['Off-site copy', 'Encrypted · separate'], ['Restore drill', 'Verify integrity']] }],
  expansion: [{ title: 'Multi-machine home lab', description: 'A future layout separates interactive builds, always-on services, storage, and independent management.', steps: [['Build laptop', 'Agents · tests'], ['Mini PC', 'Stable services'], ['NAS', 'Bulk storage'], ['Management', 'Heartbeat · remote console']] }],
};

export function FlowDiagram({ flow }: { flow: Flow }) {
  const count = flow.steps.length;
  const stepWidth = 194;
  const gap = 42;
  const width = count * stepWidth + (count - 1) * gap + 20;
  return <figure className="panel flow"><figcaption><h2>{flow.title}</h2><p>{flow.description}</p></figcaption><div className="flow-scroll" tabIndex={0} aria-label={`${flow.title} diagram`}><svg viewBox={`0 0 ${width} 98`} style={{ minWidth: count * 158 }} role="img" aria-label={flow.steps.map(step => step.join(': ')).join(' → ')}>
    {flow.steps.map(([name, sub], index) => {
      const left = 10 + index * (stepWidth + gap);
      return <g key={name}>{index > 0 && <path className="flow-line" d={`M${left - gap} 49h${gap - 7}m-6 -5 6 5 -6 5`}/>}<rect className="flow-box" x={left} y="9" width={stepWidth} height="80" rx="9"/><text className="flow-number" x={left + 14} y="30">0{index + 1}</text><text className="flow-title" x={left + 14} y="53">{name}</text><text className="flow-sub" x={left + 14} y="74">{sub}</text></g>;
    })}
  </svg></div></figure>;
}

export function ArchitectureCard({ detail = false }: { detail?: boolean }) {
  return <section className="panel architecture-card"><div className="panel-heading"><div><div className="kicker"><Network/> SYSTEM TOPOLOGY</div><h2>Platform architecture</h2><p>One host, with separate paths for private access and public apps.</p></div>{!detail && <a className="icon-button" href={route('architecture')} aria-label="Open system architecture"><ArrowUpRight/></a>}</div><Topology/><div className="topo-legend"><span><LockKeyhole/> Private overlay</span><span><Cloud/> Optional public ingress</span><span><Activity/> Proposed layout</span></div></section>;
}
