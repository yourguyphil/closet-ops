import { ArrowRight, CheckCircle2, Circle, ClipboardCheck } from 'lucide-react';
import type { EditPlan, Plan, Task } from './model';
import { route } from './navigation';

const checkedOn = '2026-11-28';
const firstCheck = '2026-11-26';

const verifiedTasks = new Map([
  ['phase-0-3', { title: 'Verify laptop specifications', date: firstCheck }],
  ['phase-3-0', { title: 'Install Tailscale', date: firstCheck }],
  ['phase-3-7', { title: 'Install Sunshine and enable its user service', date: firstCheck }],
  ['phase-4-0', { title: 'Install Git', date: firstCheck }],
  ['phase-4-1', { title: 'Install GitHub CLI', date: firstCheck }],
  ['phase-4-2', { title: 'Install Claude Code', date: firstCheck }],
  ['phase-4-3', { title: 'Install Codex', date: checkedOn }],
  ['phase-4-4', { title: 'Install T3 Code', date: firstCheck }],
  ['phase-5-0', { title: 'Install Docker Engine', date: firstCheck }],
  ['phase-5-1', { title: 'Configure Docker Compose', date: firstCheck }],
]);

function verificationDate(task: Task) {
  const verification = verifiedTasks.get(task.id);
  if (!task.custom && task.status === 'Not started' && verification?.title === task.title) {
    return verification.date;
  }
}

export function SetupProgress({ plan, edit }: { plan: Plan; edit: EditPlan }) {
  const remaining = plan.tasks.filter(verificationDate).length;

  function recordVerifiedTasks() {
    edit(current => ({
      ...current,
      tasks: current.tasks.map(task => {
        const completed = verificationDate(task);
        return completed ? { ...task, status: 'Done', completed } : task;
      }),
    }));
  }

  return <section className="panel padded setup-progress" aria-labelledby="setup-progress-title">
    <div className="split">
      <div>
        <h2 id="setup-progress-title">Home lab setup progress</h2>
        <p>
          Core tools are in place. Next up is testing the phone workflow.<br/>
          <small>Setup reviewed <time dateTime={checkedOn}>November 28, 2026</time></small>
        </p>
      </div>
      <a className="button" href={route('roadmap')}>Open roadmap <ArrowRight/></a>
    </div>
    <div className="setup-progress-grid">
      <div>
        <h3><CheckCircle2 aria-hidden="true"/> Verified on the host</h3>
        <ul>
          <li>The Linux desktop is running and the hardware inventory has been checked.</li>
          <li>Git, GitHub CLI, Claude Code, Codex, and T3 Code are installed.</li>
          <li>Private networking, desktop streaming, and container tooling are in place.</li>
        </ul>
      </div>
      <div>
        <h3><Circle aria-hidden="true"/> Next checks and setup</h3>
        <ul>
          <li><a href={route('roadmap', 'phase-3')}>Remote access</a> · Test the desktop connection from the phone over cellular and repeat after a reboot.</li>
          <li><a href={route('roadmap', 'phase-4')}>AI development</a> · Run a coding session and open a private app preview from the phone.</li>
          <li><a href={route('roadmap', 'phase-5')}>Backend infrastructure</a> · Prepare the first PostgreSQL and Redis stack.</li>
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
