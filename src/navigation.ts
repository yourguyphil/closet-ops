import { Activity, BookOpen, Boxes, Cable, CircleDollarSign, Cloud, Database, Fan, Globe, HardDrive, Laptop, Layers3, LayoutDashboard, ListChecks, Network, PlugZap, Server, Shield, ShoppingCart, Sofa, Terminal, TestTubeDiagonal } from 'lucide-react';

export const groups = [
  { label: 'Workspace', pages: [
    ['overview', 'Overview', LayoutDashboard, 'Your lab at a glance: plans, priorities, and the next steps.'],
    ['architecture', 'System Architecture', Layers3, 'How the private overlay, app ingress, and storage fit together.'],
    ['roadmap', 'Implementation Roadmap', ListChecks, 'Track the work from hardware inventory to a tested restore.'],
  ] },
  { label: 'Infrastructure', pages: [
    ['closet', 'Closet Setup', Sofa, 'Physical layout, service clearance, and cable routing.'],
    ['hardware', 'Hardware', Laptop, 'Inventory the laptop and estimate what it can host.'],
    ['cooling', 'Cooling & Safety', Fan, 'Establish a thermal baseline before relying on unattended operation.'],
    ['networking', 'Networking', Network, 'Plan your LAN, private access, and public boundary.'],
    ['power', 'Power Management', PlugZap, 'Reduce downtime and verify recovery after a power cut.'],
  ] },
  { label: 'Workloads', pages: [
    ['remote', 'Remote Development', Terminal, 'Work from your phone while builds and tests run at home.'],
    ['backend', 'Backend Infrastructure', Boxes, 'A repeatable stack for APIs, builds, caches, and local environments.'],
    ['hosting', 'Website Hosting', Globe, 'Keep private previews separate from deliberate public deployments.'],
    ['databases', 'Databases', Database, 'Choose engines, isolate clients, and practice native restores.'],
    ['applications', 'Self-Hosted Applications', Cloud, 'Evaluate tools after the core services are reliable.'],
    ['services', 'Service Registry', Server, 'Maintain a private inventory of proposed services and dependencies.'],
  ] },
  { label: 'Operations', pages: [
    ['storage', 'Storage & Backups', HardDrive, 'Size hot storage, bulk data, backup, and off-site copies.'],
    ['monitoring', 'Monitoring', Activity, 'Know what failed, when it failed, and whether you were notified.'],
    ['security', 'Security', Shield, 'Keep the management plane private and reduce blast radius.'],
    ['runbooks', 'Operations Handbook', BookOpen, 'Maintenance routines and practical recovery runbooks.'],
    ['expansion', 'Future Expansion', Cable, 'Split roles only when you can name the bottleneck.'],
  ] },
  { label: 'Planning Tools', pages: [
    ['shopping', 'Shopping List', ShoppingCart, 'Plan purchases and track estimates against actual spend.'],
    ['cost', 'Cost Calculator', CircleDollarSign, 'Model power use and compare three hardware scenarios.'],
    ['thermal', 'Thermal Test Log', TestTubeDiagonal, 'Record measured temperatures and power under sustained workloads.'],
    ['resources', 'Technical Resources', BookOpen, 'Official documentation and project links in one place.'],
  ] },
].map(group => ({ ...group, pages: group.pages.map(([id, title, Icon, description]) => ({ id, title, Icon, description } as { id: string; title: string; Icon: typeof Server; description: string })) }));

export const pages = groups.flatMap(group => group.pages.map(page => ({ ...page, group: group.label })));
export const route = (page: string, section?: string) => `#/${page}${section ? `/${encodeURIComponent(section)}` : ''}`;
