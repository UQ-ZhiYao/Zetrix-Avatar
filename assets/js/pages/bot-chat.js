/* ResearchClaw — Chat — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { tasks: [{"id": "t1", "name": "Intro test", "proj": "", "type": "Custom", "msgs": [{"me": true, "text": "Hi, introduce yourself in one sentence.", "time": "2:35 PM"}, {"me": false, "text": "I’m ResearchClaw — a calm, methodical analytical assistant who leads with conclusions, backs them with evidence, and organises complexity into clear structure.", "time": "2:35 PM"}]}, {"id": "t2", "name": "Summarise Q4 fund report", "proj": "ZY-Invest research", "type": "Research", "msgs": [{"me": true, "text": "Summarise the attached Q4 report into five bullet points for shareholders.", "time": "Yesterday"}, {"me": false, "text": "Done — five bullets covering returns, top holdings, sector moves, risks and outlook. Want a one-page PDF version?", "time": "Yesterday"}]}], cur: 't1', draft: '', typing: false, status: 'Running', toast: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2400); }
  cur() { return this.state.tasks.find((t) => t.id === this.state.cur) || this.state.tasks[0]; }
  componentDidUpdate() { const el = document.getElementById('bc-log'); const k = this.state.cur + ':' + this.cur().msgs.length + this.state.typing; if (el && this._k !== k) { this._k = k; el.scrollTop = el.scrollHeight; } }
  upd(fn) { this.setState({ tasks: this.state.tasks.map((t) => t.id === this.state.cur ? fn(t) : t) }); }
  send() {
    const st = this.state, txt = st.draft.trim(), t = this.cur();
    if (!txt) return; if (st.status !== 'Running') { this.say('ResearchClaw is stopped. Start it to send tasks.'); return; }
    if (!t.name.trim()) { this.say('Name the task first, at the top of the chat.'); return; }
    const now = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), id = st.cur;
    this.upd((x) => Object.assign({}, x, { msgs: x.msgs.concat([{ me: true, text: txt, time: now }]) }));
    this.setState({ draft: '', typing: true });
    setTimeout(() => { this.setState({ typing: false, tasks: this.state.tasks.map((x) => x.id === id ? Object.assign({}, x, { msgs: x.msgs.concat([{ me: false, text: 'On it. In the live app ResearchClaw plans the task, uses its skills and reports back here (demo reply).', time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }]) }) : x) }); }, 1100);
  }
  renderVals() {
    const st = this.state, c = this.cur(), run = st.status === 'Running';
    const projs = [];
    st.tasks.forEach((t) => { const k = t.proj || 'No project'; if (!projs.includes(k)) projs.push(k); });
    return {
      taskCount: st.tasks.length + (st.tasks.length === 1 ? ' task' : ' tasks'),
      groups: projs.map((p) => ({ label: p.toUpperCase(), tasks: st.tasks.filter((t) => (t.proj || 'No project') === p).map((t) => ({ name: t.name || 'Untitled task', type: t.type, n: String(t.msgs.length),
        row: 'width:100%;display:flex;flex-direction:column;gap:2px;align-items:flex-start;text-align:left;padding:10px;border:0;border-radius:10px;cursor:pointer;' + (t.id === c.id ? 'background:#FCE9EB' : 'background:transparent'),
        pick: () => this.setState({ cur: t.id, draft: '' }) })) })),
      newTask: () => { const id = 't' + Date.now(); this.setState({ tasks: [{ id, name: '', proj: '', type: 'Custom', msgs: [] }].concat(st.tasks), cur: id }); setTimeout(() => { const el = document.getElementById('bc-title'); el && el.focus(); }, 30); },
      newProject: () => this.say('Projects group related tasks (demo).'),
      tname: c.name, onTname: (e) => { const v = e.target.value; this.upd((x) => Object.assign({}, x, { name: v })); },
      tnameKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); const el = document.getElementById('bc-msg'); el && el.focus(); } },
      tmeta: (c.proj || 'No project') + ' · ' + c.type,
      empty: c.msgs.length === 0,
      msgs: c.msgs.map((m) => ({ text: m.text, time: m.time, who: m.me ? 'You' : 'ResearchClaw',
        wrap: 'display:flex;flex-direction:column;gap:4px;max-width:72%;' + (m.me ? 'align-self:flex-end;align-items:flex-end' : 'align-self:flex-start;align-items:flex-start'),
        bubble: 'padding:10px 14px;border-radius:14px;font-size:14px;line-height:1.5;' + (m.me ? 'background:#B3182A;color:#fff;border-bottom-right-radius:4px' : 'background:#fff;border:1px solid #ECECEF;color:#141414;border-bottom-left-radius:4px') })),
      typing: st.typing,
      draft: st.draft, onDraft: (e) => this.setState({ draft: e.target.value }), onKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.send(); } }, send: () => this.send(),
      attach: () => this.say('Attach files to the task (demo).'),
      status: st.status, statusStyle: 'font:600 11px Inter,sans-serif;padding:3px 9px;border-radius:999px;' + (run ? 'background:#E7F5EE;color:#1E7A4C' : 'background:#FFF4DE;color:#9A5B00'),
      refresh: () => this.say('Status refreshed.'),
      copyMail: () => { try { navigator.clipboard.writeText('researchclaw@agentmail.avatar.inc'); } catch (e) {} this.say('Bot email copied.'); },
      restart: () => { this.setState({ status: 'Running' }); this.say('ResearchClaw restarted.'); },
      powerLabel: run ? 'Stop' : 'Start', power: () => { this.setState({ status: run ? 'Stopped' : 'Running' }); this.say(run ? 'ResearchClaw stopped.' : 'ResearchClaw started.'); },
      toast: st.toast, toastOn: !!st.toast,
    };
  }
}
