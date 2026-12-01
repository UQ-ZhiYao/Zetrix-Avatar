/* ZYI AI Assistant — Followers — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { toast: '', followers: [], requests: [ { id: 'nm', name: 'Nexa Agent', when: '3 months ago' }, { id: 'sp', name: 'Orbit Assistant', when: '4 months ago' } ] }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state, n = st.requests.length;
    const ini = (s) => s.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    return {
      toast: st.toast, toastOn: !!st.toast,
      reqCount: String(n), noReq: n === 0,
      reqCountStyle: n ? 'min-width:20px;height:20px;padding:0 6px;box-sizing:border-box;border-radius:10px;background:#B3182A;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center' : 'display:none',
      requests: st.requests.map((r) => Object.assign({ initials: ini(r.name) }, r, {
        approve: () => { this.setState({ requests: st.requests.filter((x) => x.id !== r.id), followers: st.followers.concat([{ id: r.id, name: r.name, when: 'just now' }]) }); this.say(r.name + ' can now chat with ZYI AI Assistant.'); },
        reject: () => { this.setState({ requests: st.requests.filter((x) => x.id !== r.id) }); this.say('Request from ' + r.name + ' rejected.'); }
      })),
      nFwr: String(st.followers.length), noFwr: st.followers.length === 0,
      followers: st.followers.map((f) => Object.assign({ initials: ini(f.name) }, f, { remove: () => { this.setState({ followers: st.followers.filter((x) => x.id !== f.id) }); this.say(f.name + ' removed.'); } }))
    };
  }
}
