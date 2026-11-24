import { describe, expect, it } from 'vitest';
import { csv, defaults, electricity, importPlan, progress, shoppingTotals, storageTotals, totalWatts } from '../src/model';

describe('planning calculations', () => {
  it('calculates the 30 W baseline correctly', () => {
    const power = defaults().power;
    expect(totalWatts(power)).toBe(30);
    const bill = electricity(30, 24, 0.16);
    expect(bill.daily).toBeCloseTo(0.72);
    expect(bill.monthly).toBeCloseTo(21.6);
    expect(bill.monthCost).toBeCloseTo(3.456);
    expect(bill.yearCost).toBeCloseTo(42.048);
  });
  it('includes only selected unowned items and uses actual prices', () => {
    const first = defaults().shopping[0];
    const plan = [ { ...first, estimate: 45, quantity: 2, actual: 40, purchased: true }, { ...first, estimate: 75, owned: true }, { ...first, estimate: 25 } ];
    expect(shoppingTotals(plan, 150)).toEqual({ estimated: 115, spent: 80, remainingBudget: 70, difference: 45, purchased: 1, total: 2 });
  });
  it('applies capacity headroom separately from backup sizing', () => {
    const result = storageTotals(defaults().storage, 4);
    expect(result.current).toBeCloseTo(1.7);
    expect(result.projected).toBeCloseTo(2.75);
    expect(result.provisioned).toBeCloseTo(3.4375);
    expect(result.backup).toBeCloseTo(2.75);
    expect(result.remaining).toBeCloseTo(1.25);
  });
  it('starts with all 11 phases and no completed work', () => {
    const tasks = defaults().tasks;
    expect(tasks.length).toBeGreaterThan(90);
    expect(new Set(tasks.map(task => task.phase)).size).toBe(11);
    expect(progress(tasks).done).toBe(0);
    expect(progress([{ ...tasks[0], status: 'Done' }]).percent).toBe(100);
  });
});

describe('exports', () => {
  it('round-trips a full plan', () => {
    const initial = defaults();
    expect(importPlan(JSON.stringify(initial))).toEqual(initial);
  });
  it('rejects malformed, future, duplicate and unsafe data', () => {
    const initial = defaults();
    expect(() => importPlan('{')).toThrow(/JSON/);
    expect(() => importPlan(JSON.stringify({ ...initial, version: 2 }))).toThrow(/Invalid/);
    expect(() => importPlan(JSON.stringify({ ...initial, services: [initial.services[0], initial.services[0]] }))).toThrow(/Invalid/);
    initial.shopping[0].link = 'javascript:alert(1)';
    expect(() => importPlan(JSON.stringify(initial))).toThrow(/Invalid/);
  });
  it('quotes CSV cells and neutralizes spreadsheet formulas', () => {
    expect(csv([['Note, example', '=1+1', 'A "quote"', -10]])).toBe('"Note, example","\'=1+1","A ""quote""","-10"');
  });
});
