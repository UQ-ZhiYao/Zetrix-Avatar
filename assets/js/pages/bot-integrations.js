/* ResearchClaw — Integrations — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.L = [{"id": "tg", "name": "Telegram", "desc": "Bots and channels for alerts and two-way chat."}, {"id": "gmail", "name": "Gmail", "desc": "Read, label and send mail with a connected Google account."}, {"id": "x", "name": "X (Twitter)", "desc": "Draft posts, replies and lists on X."}, {"id": "wa", "name": "WhatsApp", "desc": "Business messaging and session-based workflows."}, {"id": "waba", "name": "WhatsApp Business (Cloud API)", "desc": "Official WhatsApp Business via Meta \u2014 no QR code."}]; this.state = { on: {}, toast: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2400); }
  renderVals() { const st = this.state;
    return { list: this.L.map((x) => { const on = !!st.on[x.id];
      return { name: x.name, desc: x.desc, ini: x.name.replace(/[^A-Za-z ]/g, '').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(), on, btn: on ? 'Disconnect' : 'Connect',
        btnStyle: 'height:36px;padding:0 14px;border-radius:10px;cursor:pointer;font:600 13px Inter,sans-serif;' + (on ? 'border:1px solid #E2E2E6;background:#fff;color:#141414' : 'border:0;background:#B3182A;color:#fff'),
        toggle: () => { const o = Object.assign({}, st.on); if (on) delete o[x.id]; else o[x.id] = 1; this.setState({ on: o }); this.say(on ? x.name + ' disconnected.' : x.name + ' connected (demo — the live app opens the sign-in for that service).'); } }; }),
      toast: st.toast, toastOn: !!st.toast }; }
}
