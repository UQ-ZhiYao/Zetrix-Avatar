/* ResearchClaw — Skills — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.SK = [{"id": "oms", "name": "WhatsApp orders", "cat": "Business Ops", "desc": "Search a catalogue, build a cart, check out and answer “where is my order” over WhatsApp.", "n": 18}, {"id": "plan", "name": "Planning with files", "cat": "Ai Agent", "desc": "Keeps a task plan, findings and progress on disk so long tasks survive interruptions.", "n": 3}, {"id": "pptx", "name": "PowerPoint decks", "cat": "Office Efficiency", "desc": "Create and edit .pptx decks with layouts, notes, charts and visual checks.", "n": 19}, {"id": "docx", "name": "Word documents", "cat": "Office Efficiency", "desc": "Create and edit .docx files with styles, tables, tracked changes and comments.", "n": 27}, {"id": "pdfmd", "name": "PDF to Markdown", "cat": "Data Analysis", "desc": "Convert PDFs to Markdown, including tables, for summaries and extraction.", "n": 9}, {"id": "vera", "name": "Document search", "cat": "Knowledge Management", "desc": "Search PDFs and document libraries and return citation-ready passages.", "n": 6}, {"id": "selfimp", "name": "Self-improving agent", "cat": "Ai Agent", "desc": "Records mistakes and corrections so the bot does better next time.", "n": 57}, {"id": "slack", "name": "Slack actions", "cat": "Office Efficiency", "desc": "React to, pin and unpin messages in Slack channels and DMs.", "n": 0}, {"id": "sop", "name": "SOP training", "cat": "Education", "desc": "Turn SOPs and process documents into interactive training sessions.", "n": 3}, {"id": "valley", "name": "Restaurant concierge", "cat": "Life Service", "desc": "Menus, reservations, dietary questions and promotions for a restaurant.", "n": 0}];
    this.state = { sub: 'mine', sq: '', cat: 'All', toast: '', inst: { plan: 1, vera: 1, pdfmd: 1 }, on: { plan: 1, vera: 1 }, zip: '', upCat: '', upVis: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2400); }
  renderVals() {
    const st = this.state, sq = st.sq.trim().toLowerCase(), v = {};
    ['mine', 'hub', 'up'].forEach((id) => { const on = st.sub === id; v['t_' + id] = String(on); v['go_' + id] = () => this.setState({ sub: id });
      v['ts_' + id] = 'height:42px;padding:0 2px;border:0;background:none;cursor:pointer;font:600 15px Inter,sans-serif;margin-bottom:-1px;border-bottom:2px solid ' + (on ? '#B3182A;color:#141414' : 'transparent;color:#6B6B73'); });
    const list = this.SK.filter((s) => (st.sub === 'hub' || st.inst[s.id]) && (st.cat === 'All' || s.cat === st.cat) && (!sq || (s.name + ' ' + s.desc + ' ' + s.cat).toLowerCase().includes(sq)));
    return Object.assign(v, {
      nInst: String(Object.keys(st.inst).length), nOn: String(Object.keys(st.on).length), showList: st.sub !== 'up', showUp: st.sub === 'up',
      sq: st.sq, onSq: (e) => this.setState({ sq: e.target.value }), cat: st.cat, onCat: (e) => this.setState({ cat: e.target.value }),
      noSkills: list.length === 0, noSkillsText: st.sub === 'mine' && !Object.keys(st.inst).length ? 'No skills installed yet. Find one in the Skill hub.' : 'No skills match.',
      skills: list.map((s) => { const isInst = !!st.inst[s.id], on = !!st.on[s.id];
        return { name: s.name, cat: s.cat, desc: s.desc, ini: s.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(), installs: String(s.n + (isInst ? 1 : 0)),
          isInst, on: String(on), onLabel: on ? 'On' : 'Off', instLabel: isInst ? 'Uninstall' : 'Install',
          instStyle: 'height:32px;padding:0 12px;border-radius:8px;cursor:pointer;font:600 12px Inter,sans-serif;' + (isInst ? 'border:1px solid #E2E2E6;background:#fff;color:#141414' : 'border:0;background:#B3182A;color:#fff'),
          sw: 'position:relative;width:34px;height:20px;border-radius:999px;background:' + (on ? '#1E7A4C' : '#D4D4DA'),
          knob: 'position:absolute;top:2px;left:' + (on ? 16 : 2) + 'px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s',
          inst: () => { const i = Object.assign({}, st.inst), o = Object.assign({}, st.on); if (isInst) { delete i[s.id]; delete o[s.id]; } else { i[s.id] = 1; o[s.id] = 1; } this.setState({ inst: i, on: o }); this.say(isInst ? s.name + ' removed from ResearchClaw.' : s.name + ' installed on ResearchClaw.'); },
          flip: () => { const o = Object.assign({}, st.on); if (on) delete o[s.id]; else o[s.id] = 1; this.setState({ on: o }); } }; }),
      zipLabel: st.zip || 'Drop a skill package here or click to choose', pickZip: () => this.setState({ zip: 'my-skill.zip · 48 KB' }),
      upCat: st.upCat, onUpCat: (e) => this.setState({ upCat: e.target.value }), upVis: st.upVis, onUpVis: (e) => this.setState({ upVis: e.target.value }),
      publish: () => { if (!st.zip) return this.say('Choose a .zip skill package first.'); if (!st.upCat || !st.upVis) return this.say('Choose a category and who can use it.'); this.setState({ zip: '', upCat: '', upVis: '' }); this.say('Published to the Skill hub (demo).'); },
      toast: st.toast, toastOn: !!st.toast,
    });
  }
}
