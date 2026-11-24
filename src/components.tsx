import { useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

export function TextField({ label, value, onChange, multiline, type = 'text', max = 300 }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean; type?: string; max?: number }) {
  return <label className="field"><span>{label}</span>{multiline ? <textarea maxLength={max} value={value} onChange={event => onChange(event.target.value)} rows={2}/> : <input maxLength={max} type={type} value={value} onChange={event => onChange(event.target.value)}/>}</label>;
}
export function NumberField({ label, value, onChange, min = 0, max = 1_000_000, step = 1, optional }: { label: string; value: number | null; onChange: (value: number | null) => void; min?: number; max?: number; step?: number; optional?: boolean }) {
  const [draft, setDraft] = useState<string | null>(null);
  return <label className="field"><span>{label}</span><input type="number" value={draft ?? value ?? ''} min={min} max={max} step={step} onChange={event => {
    const raw = event.target.value;
    const number = event.target.valueAsNumber;
    setDraft(raw);
    if (optional && !raw) onChange(null);
    else if (Number.isFinite(number) && number >= min && number <= max && (step !== 1 || Number.isInteger(number))) onChange(number);
  }} onBlur={() => setDraft(null)}/></label>;
}
export function SelectField<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (value: T) => void }) {
  return <label className="field"><span>{label}</span><select value={value} onChange={event => onChange(event.target.value as T)}>{options.map(option => <option key={option}>{option}</option>)}</select></label>;
}
export function CheckField({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return <label className="check"><input type="checkbox" checked={value} onChange={event => onChange(event.target.checked)}/><span>{label}</span></label>;
}
export function Progress({ value }: { value: number }) {
  return <div className="progress" role="progressbar" aria-label="Completion" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${value}%` }}/></div>;
}
export function CopyButton({ value, label = 'Copy' }: { value: string; label?: string }) {
  const [status, setStatus] = useState('');
  return <button className="button" type="button" onClick={async () => {
    try { await navigator.clipboard.writeText(value); setStatus('Copied'); }
    catch { setStatus('Copy unavailable'); }
    window.setTimeout(() => setStatus(''), 1600);
  }}>{status === 'Copied' ? <Check/> : <Copy/>}{status || label}</button>;
}
export function download(name: string, value: string, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([value], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function Metric({ label, value, note, icon }: { label: string; value: ReactNode; note: ReactNode; icon?: ReactNode }) {
  return <div className="panel metric"><div className="metric-top"><span>{label}</span>{icon && <span className="metric-icon">{icon}</span>}</div><strong>{value}</strong><div className="metric-note">{note}</div></div>;
}
