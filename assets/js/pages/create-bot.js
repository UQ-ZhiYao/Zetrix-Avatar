/* Zetrix Avatar — Create a bot — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { s: 1, name: '', tone: '', err: false, done: false, toast: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2400); }
  go(n) { const st = this.state; if (n > 1 && !st.name.trim()) { this.setState({ s: 1, err: true }); return; } this.setState({ s: n, err: false }); }
  renderVals() {
    const st = this.state, T = [{"id": "energetic", "label": "Energetic & Friendly", "desc": "Warm, upbeat and easy to approach."}, {"id": "gentle", "label": "Gentle & Empathetic", "desc": "Caring and aware of how the user feels."}, {"id": "pro", "label": "Professional & Precise", "desc": "Clear, polished and business-ready."}, {"id": "sharp", "label": "Sharp & Efficient", "desc": "Direct and to the point."}], tone = T.find((t) => t.id === st.tone);
    const v = {};
    [1, 2, 3].forEach((n) => { const on = st.s === n, ok = st.s > n;
      v['g' + n] = () => this.go(n); v['m' + n] = ok ? '✓' : String(n);
      v['r' + n] = 'display:flex;gap:12px;align-items:center;padding:10px 12px;border:0;border-radius:12px;cursor:pointer;' + (on ? 'background:#FCE9EB' : 'background:transparent');
      v['d' + n] = 'width:28px;height:28px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 13px Inter,sans-serif;' + (on ? 'background:#B3182A;color:#fff' : ok ? 'background:#E7F5EE;color:#1E7A4C' : 'background:#F2F2F4;color:#6B6B73'); });
    return Object.assign(v, {
      building: !st.done, done: st.done, is1: st.s === 1, is2: st.s === 2, is3: st.s === 3, hasBack: st.s > 1,
      name: st.name, onName: (e) => this.setState({ name: e.target.value, err: false }), nameKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.go(2); } }, nameErr: st.err,
      nameOr: st.name.trim() || 'Your bot',
      ideas: ["FinanceClaw", "OpsClaw", "MonitorBot", "AssistClaw", "ResearchClaw"].map((t) => ({ t, pick: () => this.setState({ name: t, err: false }) })),
      tones: T.map((t) => ({ label: t.label, desc: t.desc, on: String(st.tone === t.id), pick: () => this.setState({ tone: st.tone === t.id ? '' : t.id }),
        style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;text-align:left;padding:14px 16px;border-radius:12px;cursor:pointer;font-family:Inter,sans-serif;' + (st.tone === t.id ? 'border:1.5px solid #B3182A;background:#FFF7F8' : 'border:1px solid #E2E2E6;background:#fff') })),
      toneName: tone ? tone.label : 'Not selected', toneText: tone ? tone.label + ' — ' + tone.desc : 'Starts with a neutral tone. You can set a personality later.',
      back: () => this.go(st.s - 1), skip: () => this.setState({ tone: '', s: 3 }),
      nextLabel: st.s === 3 ? 'Create bot' : 'Next',
      next: () => { if (st.s < 3) this.go(st.s + 1); else this.setState({ done: true }); },
      discard: () => { this.setState({ s: 1, name: '', tone: '', err: false }); this.say('Draft discarded.'); },
      again: () => this.setState({ s: 1, name: '', tone: '', done: false }),
      toast: st.toast, toastOn: !!st.toast,
    });
  }
}
