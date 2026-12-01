/* Zetrix Avatar — Workspace settings — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { toast: '', name: 'Zhi Yao Ng', saved: 'Zhi Yao Ng' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state, dirty = st.name !== st.saved;
    return { toast: st.toast, toastOn: !!st.toast, name: st.name, dirty,
      onName: (e) => this.setState({ name: e.target.value }),
      reset: () => this.setState({ name: st.saved }),
      saveStyle: 'height:40px;padding:0 16px;border-radius:10px;border:0;background:#B3182A;color:#fff;font:600 14px Inter,sans-serif;' + (dirty ? 'cursor:pointer' : 'opacity:.4;cursor:default'),
      save: () => { if (!dirty) return; if (!st.name.trim()) { this.say('Name can’t be empty.'); return; } this.setState({ saved: st.name.trim(), name: st.name.trim() }); this.say('Workspace renamed to ' + st.name.trim() + '.'); },
      copyId: () => { try { navigator.clipboard.writeText('usr-xxxxxx-personal'); } catch (e) {} this.say('Workspace ID copied.'); } };
  }
}
