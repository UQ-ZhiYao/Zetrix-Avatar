/* Zetrix Avatar — Avatar bots — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.SK = [{"id": "oms", "name": "WhatsApp orders", "cat": "Business Ops", "desc": "Search a catalogue, build a cart, check out and answer “where is my order” over WhatsApp.", "n": 18}, {"id": "valley", "name": "Restaurant concierge", "cat": "Life Service", "desc": "Menus, reservations, group dining, dietary questions and promotions for a restaurant.", "n": 0}, {"id": "plan", "name": "Planning with files", "cat": "Ai Agent", "desc": "Keeps a task plan, findings and progress on disk so long tasks survive interruptions.", "n": 3}, {"id": "slack", "name": "Slack actions", "cat": "Office Efficiency", "desc": "React to, pin and unpin messages in Slack channels and DMs.", "n": 0}, {"id": "pptx", "name": "PowerPoint decks", "cat": "Office Efficiency", "desc": "Create and edit .pptx decks with layouts, notes, charts and visual checks.", "n": 19}, {"id": "docx", "name": "Word documents", "cat": "Office Efficiency", "desc": "Create and edit .docx files with styles, tables, tracked changes and comments.", "n": 27}, {"id": "pdfmd", "name": "PDF to Markdown", "cat": "Data Analysis", "desc": "Convert PDFs to Markdown, including tables, for summaries and extraction.", "n": 9}, {"id": "vera", "name": "Document search", "cat": "Knowledge Management", "desc": "Search PDFs and document libraries and return citation-ready passages.", "n": 6}, {"id": "selfimp", "name": "Self-improving agent", "cat": "Ai Agent", "desc": "Records mistakes and corrections so the bot does better next time.", "n": 57}, {"id": "sop", "name": "SOP training", "cat": "Education", "desc": "Turn SOPs and process documents into interactive training sessions.", "n": 3}];
    this.state = { plan: 'free', tab: 'bots', sub: 'hub', q: '', sort: 'new', sq: '', cat: 'All', toast: '',
      bots: [{"id": "ops", "name": "OpsClaw", "tone": "Professional & Precise", "skills": ["docx", "pptx", "plan"], "status": "Running", "last": "Finished “Weekly ops report” · 2h ago", "made": "5 Dec 2026"}, {"id": "res", "name": "ResearchClaw", "tone": "Neutral tone", "skills": ["vera", "pdfmd"], "status": "Idle", "last": "No tasks yet", "made": "7 Dec 2026"}],
      inst: { docx: 1, pptx: 1, plan: 1, vera: 1, pdfmd: 1 }, on: { docx: 1, pptx: 1, plan: 1, vera: 1, pdfmd: 1 },
      zip: '', upCat: '', upVis: '' };
    try { if ((window.location.hash || '') === '#trial') this.state.plan = 'trial'; } catch (e) {}
  }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state, trial = st.plan === 'trial', q = st.q.trim().toLowerCase(), sq = st.sq.trim().toLowerCase();
    const skName = (id) => (this.SK.find((s) => s.id === id) || { name: id }).name;
    let bots = st.bots.filter((b) => !q || b.name.toLowerCase().includes(q));
    if (st.sort === 'name') bots = bots.slice().sort((a, b) => a.name.localeCompare(b.name));
    const tabS = (on, big) => 'height:' + (big ? 42 : 34) + 'px;padding:0 ' + (big ? 2 : 12) + 'px;cursor:pointer;font:600 ' + (big ? 15 : 13) + 'px Inter,sans-serif;' +
      (big ? 'border:0;background:none;margin-bottom:-1px;border-bottom:2px solid ' + (on ? '#B3182A;color:#141414' : 'transparent;color:#6B6B73')
           : 'border-radius:999px;border:1px solid ' + (on ? '#141414;background:#141414;color:#fff' : '#E2E2E6;background:#fff;color:#3A3A40'));
    const v = {};
    [['bots', 1], ['skills', 1]].forEach(([id]) => { v['t_' + id] = String(st.tab === id); v['ts_' + id] = tabS(st.tab === id, true); v['go_' + id] = () => this.setState({ tab: id }); });
    ['hub', 'mine', 'up'].forEach((id) => { v['t_' + id] = String(st.sub === id); v['ts_' + id] = tabS(st.sub === id, false); v['go_' + id] = () => this.setState({ sub: id }); });
    const list = this.SK.filter((s) => (st.sub === 'hub' || st.inst[s.id]) && (st.cat === 'All' || s.cat === st.cat) && (!sq || (s.name + ' ' + s.desc + ' ' + s.cat).toLowerCase().includes(sq)));
    return Object.assign(v, {
      locked: !trial, trial,
      startTrial: () => { this.setState({ plan: 'trial' }); this.say('Your 3-day free trial is active. No card needed until it ends.'); },
      onBots: st.tab === 'bots', onSkills: st.tab === 'skills',
      q: st.q, onQ: (e) => this.setState({ q: e.target.value }), sort: st.sort, onSort: (e) => this.setState({ sort: e.target.value }),
      noBots: bots.length === 0,
      bots: bots.map((b) => ({ name: b.name, tone: b.tone, made: b.made, last: b.last, status: b.status,
        stStyle: 'flex:none;font:600 11px Inter,sans-serif;padding:3px 9px;border-radius:999px;' + (b.status === 'Running' ? 'background:#E7F5EE;color:#1E7A4C' : b.status === 'Paused' ? 'background:#FFF4DE;color:#9A5B00' : 'background:#F2F2F4;color:#55555C'),
        sk: b.skills.map((id) => ({ name: skName(id) })),
        toggleLabel: b.status === 'Paused' ? 'Resume' : 'Pause',
        toggle: () => { const s = b.status === 'Paused' ? 'Idle' : 'Paused'; this.setState({ bots: st.bots.map((x) => x.id === b.id ? Object.assign({}, x, { status: s }) : x) }); this.say(b.name + (s === 'Paused' ? ' is paused.' : ' is ready for tasks.')); } })),
      nInst: String(Object.keys(st.inst).length), nOn: String(Object.keys(st.on).length),
      showList: st.sub !== 'up', showUp: st.sub === 'up',
      sq: st.sq, onSq: (e) => this.setState({ sq: e.target.value }), cat: st.cat, onCat: (e) => this.setState({ cat: e.target.value }),
      noSkills: list.length === 0, noSkillsText: st.sub === 'mine' && Object.keys(st.inst).length === 0 ? 'No skills installed yet. Install one from the Skill hub.' : 'No skills match.',
      skills: list.map((s) => { const isInst = !!st.inst[s.id], on = !!st.on[s.id];
        return { name: s.name, cat: s.cat, desc: s.desc, ini: s.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(), installs: String(s.n + (isInst ? 1 : 0)),
          isInst, on: String(on), onLabel: on ? 'Enabled' : 'Disabled', instLabel: isInst ? 'Uninstall' : 'Install',
          instStyle: 'height:32px;padding:0 12px;border-radius:8px;cursor:pointer;font:600 12px Inter,sans-serif;' + (isInst ? 'border:1px solid #E2E2E6;background:#fff;color:#141414' : 'border:0;background:#B3182A;color:#fff'),
          sw: 'position:relative;width:34px;height:20px;border-radius:999px;transition:background .15s;background:' + (on ? '#1E7A4C' : '#D4D4DA'),
          knob: 'position:absolute;top:2px;left:' + (on ? 16 : 2) + 'px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s',
          inst: () => { const i = Object.assign({}, st.inst), o = Object.assign({}, st.on); if (isInst) { delete i[s.id]; delete o[s.id]; } else { i[s.id] = 1; o[s.id] = 1; } this.setState({ inst: i, on: o }); this.say(isInst ? s.name + ' uninstalled.' : s.name + ' installed and enabled.'); },
          flip: () => { const o = Object.assign({}, st.on); if (on) delete o[s.id]; else o[s.id] = 1; this.setState({ on: o }); } }; }),
      zipLabel: st.zip || 'Drop a skill package here or click to choose',
      pickZip: () => this.setState({ zip: 'my-skill.zip · 48 KB' }),
      upCat: st.upCat, onUpCat: (e) => this.setState({ upCat: e.target.value }), upVis: st.upVis, onUpVis: (e) => this.setState({ upVis: e.target.value }),
      publish: () => { if (!st.zip) return this.say('Choose a .zip skill package first.'); if (!st.upCat || !st.upVis) return this.say('Choose a category and who can use it.'); this.setState({ zip: '', upCat: '', upVis: '' }); this.say('Published to the Skill hub (demo). Install it to use it in a bot.'); },
      toast: st.toast, toastOn: !!st.toast,
    });
  }
}
