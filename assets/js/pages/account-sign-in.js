/* Zetrix Avatar — Sign-in methods — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { ph: 'idle', phNum: '', phCode: '', phSent: false, phSaved: '', g: false, toast: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state;
    const mask = (n) => '+60 ' + n.slice(0, 2) + '-••• ' + n.slice(-4);
    return {
      toast: st.toast, toastOn: !!st.toast,
      phIdle: st.ph === 'idle', phAdding: st.ph === 'adding', phOn: st.ph === 'on',
      phoneSub: st.ph === 'on' ? mask(st.phSaved) + ' · verified' : 'Not connected',
      phStart: () => this.setState({ ph: 'adding', phNum: '', phCode: '', phSent: false }),
      phCancel: () => this.setState({ ph: 'idle', phSent: false }),
      phNum: st.phNum, onPh: (e) => this.setState({ phNum: e.target.value.replace(/\D/g, '').slice(0, 10) }),
      sendLabel: st.phSent ? 'Resend code' : 'Send code', phSent: st.phSent,
      phSend: () => { if (st.phNum.length < 9) { this.say('Enter a Malaysian mobile number, e.g. 123456789.'); return; } this.setState({ phSent: true }); this.say('Prototype: a 6-digit code would be sent by SMS.'); },
      phCode: st.phCode, onPhCode: (e) => this.setState({ phCode: e.target.value.replace(/\D/g, '').slice(0, 6) }),
      phVerify: () => { if (st.phCode.length !== 6) { this.say('Enter the 6-digit code.'); return; } this.setState({ ph: 'on', phSaved: st.phNum, phSent: false }); this.say('Phone added. You can now sign in with it.'); },
      phRemove: () => { this.setState({ ph: 'idle', phSaved: '' }); this.say('Phone removed.'); },
      gSub: st.g ? 'Connected as you@example.com' : 'Not connected', gBtn: st.g ? 'Disconnect' : 'Connect Google',
      gToggle: () => { this.setState({ g: !st.g }); this.say(st.g ? 'Google disconnected.' : 'Prototype: Google sign-in opens in a pop-up; now connected.'); }
    };
  }
}
