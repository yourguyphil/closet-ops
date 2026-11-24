import { z } from 'zod';
import { inventory, phases } from './seed';

const text = (max = 300) => z.string().max(max);
const name = text(100);
const amount = (max = 1_000_000) => z.number().min(0).max(max);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const id = text(100).min(1);
export const priorities = ['Essential', 'High', 'Recommended', 'Conditional', 'Optional', 'Future'] as const;
export const taskStatuses = ['Not started', 'In progress', 'Blocked', 'Done'] as const;
export const accesses = ['Private', 'Internal', 'Public', 'Configurable'] as const;
export const serviceStatuses = ['Planned', 'Testing', 'Configured', 'Paused'] as const;

const safeLink = (value: string) => value === '' || /^https?:\/\//i.test(value) && URL.canParse(value);
const itemSchema = z.object({ id, name, category: text(), priority: z.enum(priorities), need: z.boolean(), purchased: z.boolean(), owned: z.boolean(), quantity: amount(1000).int().min(1), estimate: amount(), actual: amount().nullable(), link: text(2048).refine(safeLink), notes: text(2000) });
const taskSchema = z.object({ id, title: name, phase: amount(10).int(), status: z.enum(taskStatuses), priority: z.enum(priorities), notes: text(2000), dependencies: z.array(id).max(40), completed: date.nullable(), custom: z.boolean() });
const serviceSchema = z.object({ id, name, description: text(2000), stack: text(), category: text(), port: amount(65535).int(), access: z.enum(accesses), hostname: text(), dependencies: text(), ram: amount(1024), deployment: text(), backup: text(), status: z.enum(serviceStatuses) });
const thermalSchema = z.object({ id, date, workload: name, cpu: z.number().min(-50).max(150), ambient: z.number().min(-50).max(150), disk: z.number().min(-50).max(150).nullable(), watts: amount(5000), notes: text(2000) });
const uniqueRows = <T extends z.ZodType<{ id: string }>>(schema: T) => z.array(schema).max(1000).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);
const planSchema = z.object({
  version: z.literal(1),
  hardware: z.object({ title: name, laptop: name, cpu: text(), ram: amount(1024), ssd: amount(100_000), targetRam: amount(1024), targetSsd: amount(100_000), external: amount(100), verified: z.boolean(), os: text() }),
  power: z.object({ idle: amount(5000), load: amount(5000), loadShare: amount(100), disk: amount(5000), network: amount(5000), fans: amount(5000), ups: amount(5000), other: amount(5000), hours: amount(24), rate: amount(100), mini: amount(5000), desktop: amount(5000) }),
  ram: z.object({ host: amount(256), database: amount(256), services: amount(256), builds: amount(256), reserve: amount(256) }),
  storage: z.object({ media: amount(1000), projects: amount(1000), databases: amount(1000), other: amount(1000), annualGrowth: amount(1000), years: amount(30), headroom: amount(95), copies: amount(10).int().min(1) }),
  budget: amount(), shopping: uniqueRows(itemSchema), tasks: uniqueRows(taskSchema), services: uniqueRows(serviceSchema), thermal: uniqueRows(thermalSchema),
});
export type Plan = z.infer<typeof planSchema>;
export type Item = z.infer<typeof itemSchema>;
export type Task = z.infer<typeof taskSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Thermal = z.infer<typeof thermalSchema>;
export type EditPlan = (update: (old: Plan) => Plan) => void;
export const storageKey = 'closetops-plan-v1';
export const uid = () => globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);
export const localDate = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
export const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
export const num = (value: number, maximumFractionDigits = 2) => value.toLocaleString('en-US', { maximumFractionDigits });
export const plainItem = (): Item => ({ id: uid(), name: 'New item', category: 'General', priority: 'Optional', quantity: 1, estimate: 0, actual: null, need: true, purchased: false, owned: false, link: '', notes: '' });
export const plainService = (): Service => ({ id: uid(), name: 'New service', description: '', stack: '', category: 'General', port: 0, access: 'Private', hostname: '', dependencies: '', ram: 0, deployment: '', backup: '', status: 'Planned' });
export const plainThermal = (): Thermal => ({ id: uid(), date: localDate(), workload: 'Idle baseline', cpu: 0, ambient: 0, disk: null, watts: 0, notes: '' });
const serviceSeeds = [
  ['T3 Code', 'Developer tools', 'T3 Code', 'Private', 0], ['Personal cloud', 'Storage', 'Existing deployment', 'Private', 0],
  ['PostgreSQL', 'Data', 'PostgreSQL', 'Internal', 5432], ['Redis', 'Data', 'Redis', 'Internal', 6379], ['Sunshine (Moonlight host)', 'Developer tools', 'Sunshine', 'Private', 47990],
  ['Homepage', 'Operations', 'Homepage', 'Private', 3000], ['Uptime Kuma', 'Operations', 'Uptime Kuma', 'Private', 3001],
  ['Spring Boot API', 'Applications', 'Java', 'Configurable', 8080], ['.NET API', 'Applications', 'ASP.NET Core', 'Configurable', 8080],
  ['Personal portfolio', 'Websites', 'Static', 'Public', 0], ['Game website', 'Websites', 'Static', 'Public', 0],
  ['Development preview', 'Developer tools', 'Vite', 'Private', 5173],
] as const;

export function defaults(): Plan {
  return {
    version: 1,
    hardware: { title: 'Apartment Home Lab', laptop: 'HP ENVY x360 (unverified)', cpu: 'Intel Core i5 (unverified)', ram: 8, ssd: 256, targetRam: 16, targetSsd: 1000, external: 4, verified: false, os: 'Ubuntu Desktop LTS' },
    power: { idle: 23, load: 51, loadShare: 25, disk: 0, network: 0, fans: 0, ups: 0, other: 0, hours: 24, rate: 0.16, mini: 18, desktop: 85 },
    ram: { host: 3, database: 1.25, services: 2, builds: 3, reserve: 1.5 },
    storage: { media: 1.2, projects: 0.25, databases: 0.1, other: 0.15, annualGrowth: 0.35, years: 3, headroom: 20, copies: 1 },
    budget: 750,
    shopping: inventory.map(([name, estimate, priority], index) => ({ ...plainItem(), id: `item-${index}`, name, estimate, priority, category: /HDD|SSD|RAM|remote management/.test(name) ? 'Hardware' : /UPS|energy/.test(name) ? 'Power' : /Ethernet|switch/.test(name) ? 'Network' : 'Workspace', need: ['Essential', 'Recommended', 'High'].includes(priority) })),
    tasks: phases.flatMap(phase => phase.tasks.map((title, index) => ({ id: `phase-${phase.id}-${index}`, title, phase: phase.id, status: 'Not started', priority: index < 2 ? 'High' : 'Recommended', notes: '', completed: null, dependencies: index ? [`phase-${phase.id}-${index - 1}`] : [], custom: false }))),
    services: serviceSeeds.map(([name, category, stack, access, port], index) => ({ ...plainService(), id: `service-${index}`, name, category, stack, access, port, description: 'Illustrative entry; confirm before deploying.' })), thermal: [],
  };
}

export function importPlan(raw: string): Plan {
  if (raw.length > 3_000_000) throw new Error('This export is too large.');
  let value: unknown;
  try { value = JSON.parse(raw); } catch { throw new Error('This file is not valid JSON.'); }
  const parsed = planSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid ClosetOps v1 export. Current data has not changed.');
  return parsed.data;
}

export function progress(tasks: Task[]) {
  const done = tasks.filter(task => task.status === 'Done').length;
  return { done, total: tasks.length, percent: tasks.length ? Math.round(done / tasks.length * 100) : 0 };
}

export function electricity(watts: number, hours: number, rate: number) {
  const daily = watts * hours / 1000;
  return { daily, monthly: daily * 30, monthCost: daily * 30 * rate, yearCost: daily * 365 * rate };
}
export function totalWatts(power: Plan['power']) {
  return power.idle * (1 - power.loadShare / 100) + power.load * power.loadShare / 100 + power.disk + power.network + power.fans + power.ups + power.other;
}
export function shoppingTotals(items: Item[], budget: number) {
  const needed = items.filter(item => item.need && !item.owned);
  const estimated = needed.reduce((sum, item) => sum + Math.round(item.estimate * 100) * item.quantity, 0) / 100;
  const spent = items.filter(item => !item.owned && item.purchased && item.actual !== null).reduce((sum, item) => sum + Math.round((item.actual ?? 0) * 100) * item.quantity, 0) / 100;
  const remainingEstimate = needed.filter(item => !item.purchased).reduce((sum, item) => sum + Math.round(item.estimate * 100) * item.quantity, 0) / 100;
  return { estimated, spent, remainingBudget: budget - spent, difference: budget - spent - remainingEstimate, purchased: needed.filter(item => item.purchased).length, total: needed.length };
}
export function storageTotals(storage: Plan['storage'], capacity: number) {
  const current = storage.media + storage.projects + storage.databases + storage.other;
  const projected = current + storage.annualGrowth * storage.years;
  const provisioned = projected / (1 - storage.headroom / 100);
  return { current, projected, provisioned, remaining: capacity - projected, backup: projected * storage.copies };
}
export function csv(rows: (string | number)[][]) {
  return rows.map(row => row.map(cell => {
    const formula = typeof cell === 'string' && (/^\s*[=+\-@]/.test(cell) || /^[\t\r\n]/.test(cell));
    return `"${(formula ? "'" + cell : String(cell)).replaceAll('"', '""')}"`;
  }).join(',')).join('\r\n');
}
