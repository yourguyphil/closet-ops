import { CheckField, NumberField, TextField } from './components';
import { num, storageTotals } from './model';
import type { EditPlan, Plan } from './model';

export type PlanProps = { plan: Plan; edit: EditPlan };

export function Hardware({ plan, edit }: PlanProps) {
  const update = (patch: Partial<Plan['hardware']>) => edit(old => ({ ...old, hardware: { ...old.hardware, ...patch } }));
  const used = Object.values(plan.ram).reduce((sum, current) => sum + current, 0);
  return <div className="tool-stack"><section className="panel padded" id="inventory-editor"><div className="kicker">LOCAL INVENTORY</div><h2>Hardware configuration</h2><p>Defaults are unverified. Record actual specifications after checking the device.</p><div className="form-grid">
    <TextField label="Project title" value={plan.hardware.title} onChange={title => update({ title })} max={100}/>
    <TextField label="Laptop model" value={plan.hardware.laptop} onChange={laptop => update({ laptop })} max={100}/>
    <TextField label="Processor" value={plan.hardware.cpu} onChange={cpu => update({ cpu })}/>
    <TextField label="Operating system plan" value={plan.hardware.os} onChange={os => update({ os })}/>
    {([['ram', 'Installed RAM (GB)', 1024], ['ssd', 'Installed SSD (GB)', 100000], ['targetRam', 'Target RAM (GB)', 1024], ['targetSsd', 'Target SSD (GB)', 100000], ['external', 'Planned external storage (TB)', 100]] as const).map(([key, label, max]) => <NumberField key={key} label={label} value={plan.hardware[key]} max={max} step={0.1} onChange={value => update({ [key]: value })}/>)}
  </div><CheckField label="I verified the installed hardware" value={plan.hardware.verified} onChange={verified => update({ verified })}/></section>
  <section className="panel padded" id="ram-planner"><div className="kicker">CAPACITY ESTIMATE</div><h2>RAM capacity estimator</h2><p>Estimate concurrent peak usage and leave room for bursts. Measure the actual working set before committing to more services.</p><div className="form-grid">{([['host', 'Host and WSL (GB)'], ['database', 'Databases (GB)'], ['services', 'Other services (GB)'], ['builds', 'Concurrent builds (GB)'], ['reserve', 'Safety reserve (GB)']] as const).map(([key, label]) => <NumberField key={key} label={label} value={plan.ram[key]} max={256} step={0.25} onChange={value => edit(old => ({ ...old, ram: { ...old.ram, [key]: value } }))}/>)}</div><div className="summary-strip"><span>Concurrent budget <strong>{num(used)} GB</strong></span><span>Current headroom <strong>{num(plan.hardware.ram - used)} GB</strong></span><span>Target headroom <strong>{num(plan.hardware.targetRam - used)} GB</strong></span></div></section></div>;
}

export function StoragePlanner({ plan, edit }: PlanProps) {
  const calc = storageTotals(plan.storage, plan.hardware.external);
  return <section className="panel padded" id="storage-planner"><div className="kicker">CAPACITY ESTIMATE</div><h2>Storage planner</h2><p>Use decimal TB. Keep working capacity and backup capacity separate. Version retention, filesystem overhead, and compression can change actual needs.</p><div className="form-grid">
    {([['media', 'Media (TB)', 1000, 0.01], ['projects', 'Projects (TB)', 1000, 0.01], ['databases', 'Databases (TB)', 1000, 0.01], ['other', 'Other (TB)', 1000, 0.01], ['annualGrowth', 'Growth per year (TB)', 1000, 0.01], ['years', 'Planning horizon (years)', 30, 1], ['headroom', 'Target free capacity (%)', 95, 1], ['copies', 'Independent backup copies', 10, 1]] as const).map(([key, label, max, step]) => <NumberField key={key} label={label} value={plan.storage[key]} max={max} min={key === 'copies' ? 1 : 0} step={step} onChange={value => edit(old => ({ ...old, storage: { ...old.storage, [key]: value } }))}/>)}
  </div><div className="summary-strip"><span>Current <strong>{num(calc.current)} TB</strong></span><span>Projected <strong>{num(calc.projected)} TB</strong></span><span>Primary with headroom <strong>{num(calc.provisioned)} TB</strong></span><span>Free on planned drive <strong>{num(calc.remaining)} TB</strong></span><span>Backup copies combined <strong>{num(calc.backup)} TB</strong></span></div></section>;
}
