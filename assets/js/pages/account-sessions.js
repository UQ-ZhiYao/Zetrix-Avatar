/* Zetrix Avatar — Sessions — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { mode: 'idle', toast: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state;
    return {
      toast: st.toast, toastOn: !!st.toast,
      sessions: [{ name: 'Web browser', signed: 'Dec 1, 2026, 3:19 PM', expires: 'Dec 31, 2026, 3:19 PM', tagStyle: 'font-size:11px;font-weight:600;color:#1E7A4C;background:#E7F5EE;padding:2px 8px;border-radius:999px;margin-left:6px' }],
      idle: st.mode === 'idle', asking: st.mode === 'ask',
      ask: () => this.setState({ mode: 'ask' }), cancel: () => this.setState({ mode: 'idle' })
    };
  }
}
