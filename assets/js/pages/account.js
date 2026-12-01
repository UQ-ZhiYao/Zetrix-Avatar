/* Zetrix Avatar — Profile — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { first: 'Zhi Yao', last: 'Ng', saved: { first: 'Zhi Yao', last: 'Ng' }, del: 'idle', delText: '', toast: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state, dirty = st.first !== st.saved.first || st.last !== st.saved.last;
    const ok = st.delText === 'DELETE';
    return {
      toast: st.toast, toastOn: !!st.toast,
      first: st.first, last: st.last, dirty,
      initials: ((st.first[0] || '') + (st.last[0] || '')).toUpperCase() || '?',
      onFirst: (e) => this.setState({ first: e.target.value }), onLast: (e) => this.setState({ last: e.target.value }),
      reset: () => this.setState({ first: st.saved.first, last: st.saved.last }),
      save: () => { if (!st.first.trim() || !st.last.trim()) { this.say('First and last name are required.'); return; } this.setState({ saved: { first: st.first.trim(), last: st.last.trim() }, first: st.first.trim(), last: st.last.trim() }); this.say('Profile saved.'); },
      delIdle: st.del === 'idle', delAsking: st.del === 'ask', delText: st.delText,
      onDel: (e) => this.setState({ delText: e.target.value }),
      delAsk: () => this.setState({ del: 'ask' }), delCancel: () => this.setState({ del: 'idle', delText: '' }),
      delBtn: 'height:40px;padding:0 16px;border-radius:10px;border:0;font:600 14px Inter,sans-serif;color:#fff;background:#B3182A;' + (ok ? 'cursor:pointer' : 'opacity:.4;cursor:not-allowed'),
      delGo: () => { if (!ok) return; this.setState({ del: 'idle', delText: '' }); this.say('Prototype only — your account was not deleted.'); }
    };
  }
}
