/* Zetrix Avatar — Subscription — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { toast: '', subs: [['PMX AI','Oct 10, 2026'],['Avatar Zetrix','Sep 3, 2026'],['Aria Chen','Apr 14, 2026'],['Sofia Rahman','Apr 14, 2026'],['Marcus Lee','Apr 14, 2026']] }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state;
    return { toast: st.toast, toastOn: !!st.toast, count: String(st.subs.length), none: st.subs.length === 0,
      subs: st.subs.map(([name, since]) => ({ name, since, ini: name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
        unfollow: () => { this.setState({ subs: st.subs.filter((x) => x[0] !== name) }); this.say('Unfollowed ' + name + '. It’s removed from Network too.'); } })) };
  }
}
