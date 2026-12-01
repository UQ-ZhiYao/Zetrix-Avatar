/* Zetrix Avatar — Members — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { toast: '', email: '', role: 'member', invites: [] }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  invite() {
    const st = this.state, e = st.email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) { this.say('Enter a valid email address.'); return; }
    if (st.invites.some((v) => v.email === e)) { this.say(e + ' is already invited.'); return; }
    this.setState({ email: '', invites: st.invites.concat([{ email: e, role: st.role }]) }); this.say('Invite sent to ' + e + '.');
  }
  renderVals() {
    const st = this.state;
    return { toast: st.toast, toastOn: !!st.toast, email: st.email, role: st.role,
      memberCount: '1 member' + (st.invites.length ? ' · ' + st.invites.length + ' pending' : ''),
      onEmail: (e) => this.setState({ email: e.target.value }), onRole: (e) => this.setState({ role: e.target.value }),
      onKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.invite(); } }, invite: () => this.invite(),
      invites: st.invites.map((v) => ({ email: v.email, ini: v.email[0].toUpperCase(), role: v.role === 'admin' ? 'Admin' : 'Member',
        revoke: () => { this.setState({ invites: st.invites.filter((x) => x.email !== v.email) }); this.say('Invite to ' + v.email + ' revoked.'); } })) };
  }
}
