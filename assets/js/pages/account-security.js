/* Zetrix Avatar — Security — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { cur: '', nw: '', conf: '', tfa: 'off', code: '', codes: [], keys: [], toast: '' }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state, p = st.nw;
    const pill = (ok) => 'font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;white-space:nowrap;' + (ok ? 'color:#1E7A4C;background:#E7F5EE' : 'color:#55555C;background:#F2F2F4');
    const R = [['8–64 characters', p.length >= 8 && p.length <= 64], ['One uppercase letter (A–Z)', /[A-Z]/.test(p)], ['One lowercase letter (a–z)', /[a-z]/.test(p)], ['One number (0–9)', /[0-9]/.test(p)], ['One special character (e.g. ! @ # $)', /[^A-Za-z0-9]/.test(p)], ['Different from your current password', !!p && p !== st.cur]];
    const allOk = R.every((r) => r[1]), match = !!st.conf && st.conf === p, ready = allOk && match && !!st.cur;
    const rnd = () => Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    return {
      toast: st.toast, toastOn: !!st.toast,
      cur: st.cur, nw: st.nw, conf: st.conf,
      onCur: (e) => this.setState({ cur: e.target.value }), onNew: (e) => this.setState({ nw: e.target.value }), onConf: (e) => this.setState({ conf: e.target.value }),
      rules: R.map(([text, ok]) => ({ text, mark: ok ? '✓' : '', dot: 'width:18px;height:18px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;box-sizing:border-box;' + (ok ? 'background:#1E7A4C' : 'border:2px solid #D0D0D6') })),
      matchText: st.conf ? (match ? 'Passwords match.' : 'Passwords don’t match yet.') : '', matchStyle: 'font-size:12px;color:' + (match ? '#1E7A4C' : '#B3182A'),
      saveStyle: 'height:40px;padding:0 16px;border-radius:10px;border:0;background:#B3182A;color:#fff;font:600 14px Inter,sans-serif;' + (ready ? 'cursor:pointer' : 'opacity:.4;cursor:not-allowed'),
      savePw: () => { if (!ready) { this.say(!st.cur ? 'Enter your current password.' : !allOk ? 'The new password doesn’t meet every rule yet.' : 'The two new passwords don’t match.'); return; } this.setState({ cur: '', nw: '', conf: '' }); this.say('Password updated.'); },
      tfaOff: st.tfa === 'off', tfaSetup: st.tfa === 'setup', tfaOn: st.tfa === 'on',
      tfaLabel: st.tfa === 'on' ? 'On' : 'Off', tfaBadge: pill(st.tfa === 'on'),
      tfaStart: () => this.setState({ tfa: 'setup', code: '' }), tfaCancel: () => this.setState({ tfa: 'off', code: '' }),
      code: st.code, onCode: (e) => this.setState({ code: e.target.value.replace(/\D/g, '').slice(0, 6) }),
      tfaVerify: () => { if (st.code.length !== 6) { this.say('Enter the 6-digit code from your app.'); return; } this.setState({ tfa: 'on', code: '', codes: Array.from({ length: 8 }, rnd) }); this.say('Two-factor authentication is on.'); },
      tfaOff2: () => { this.setState({ tfa: 'off', codes: [] }); this.say('Two-factor authentication turned off.'); },
      codes: st.codes, dlCodes: () => this.say('Recovery codes downloaded as a text file.'),
      keyCount: String(st.keys.length), noKeys: st.keys.length === 0,
      addKey: () => { const n = st.keys.length + 1; this.setState({ keys: st.keys.concat([{ id: Date.now(), name: 'Passkey ' + n + ' · this device', when: 'just now' }]) }); this.say('Passkey added. Next time, sign in with your fingerprint, face or screen lock.'); },
      keys: st.keys.map((k) => Object.assign({}, k, { remove: () => { this.setState({ keys: st.keys.filter((x) => x.id !== k.id) }); this.say(k.name + ' removed.'); } }))
    };
  }
}
