import { ArrowRight, CheckCircle2, Circle, ClipboardCheck } from 'lucide-react';
import type { EditPlan, Plan, Task } from './model';
import { route } from './navigation';

const checkedOn = '2026-11-26';

const verifiedTasks = new Map([
  ['phase-0-3', 'Verify laptop specifications'],
  ['phase-3-7', 'Install Sunshine and enable its user service'],
  ['phase-4-0', 'Install Git'],
  ['phase-4-1', 'Install GitHub CLI'],
  ['phase-4-2', 'Install Claude Code'],
  ['phase-4-4', 'Install T3 Code'],
]);

function canRecord(task: Task) {
  return !task.custom && task.status === 'Not started' && verifiedTasks.get(task.id) === task.title;
}

export function SetupProgress({ plan, edit }: { plan: Plan; edit: EditPlan }) {
  const remaining = plan.tasks.filter(canRecord).length;

  function recordVerifiedTasks() {
    edit(current => ({
      ...current,
      tasks: current.tasks.map(task => canRecord(task)
        ? { ...task, status: 'Done', completed: checkedOn }
        : task),
    }));
  }

  return <section className="panel padded setup-progress" aria-labelledby="setup-progress-title">
    <div className="split">
      <div>
        <h2 id="setup-progress-title">Home lab setup progress</h2>
        <p>Machine checked <time dateTime={checkedOn}>November 26, 2026</time></p>
      </div>
      <a className="button" href={route('roadmap')}>Open roadmap <ArrowRight/></a>
    </div>
    <div className="setup-progress-grid">
      <div>
        <h3><CheckCircle2 aria-hidden="true"/> Verified on the host</h3>
        <ul>
          <li>Debian 13 boots to an X11 desktop on the internal SSD. The host has a Core i5-1035G1 and 8 GB RAM.</li>
          <li>SSH and Sunshine are running. Sunshine has two saved client pairings.</li>
          <li>T3 Code responds locally. Git, GitHub CLI, Claude Code, Node.js, and Python are installed.</li>
        </ul>
      </div>
      <div>
        <h3><Circle aria-hidden="true"/> Next checks and setup</h3>
        <ul>
          <li><a href={route('roadmap', 'phase-3')}>Remote access</a> · Set up Tailscale, verify key-only SSH, and restrict access to the tailnet. Test SSH and Moonlight from cellular, after a reboot, and with the lid closed.</li>
          <li><a href={route('roadmap', 'phase-4')}>AI development</a> · Test a coding session and a private preview from the phone.</li>
          <li><a href={route('roadmap', 'phase-5')}>Backend infrastructure</a> · Install Docker and Compose before bringing up PostgreSQL and Redis.</li>
        </ul>
      </div>
    </div>
    <div className="setup-progress-actions">
      {remaining > 0 && <button className="button primary" type="button" onClick={recordVerifiedTasks}>
        <ClipboardCheck/> Record {remaining} verified {remaining === 1 ? 'task' : 'tasks'}
      </button>}
      <p role="status">{remaining > 0 ? 'Add these completions to your browser’s roadmap, then update tasks there as you go.' : 'Keep tracking task status and notes in your browser’s roadmap.'}</p>
    </div>
  </section>;
}
