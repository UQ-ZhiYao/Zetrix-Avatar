/* ResearchClaw — Settings — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); const saved = { name: 'ResearchClaw', tone: 'Professional & Precise', desc: 'Research and analysis for ZY-Invest: summaries, comparisons and source-backed answers.' };
    let tab = 'profile'; try { const h = (window.location.hash || '').slice(1); if (['profile', 'tz', 'widget', 'activity'].includes(h)) tab = h; } catch (e) {}
    this.state = Object.assign({ tab, saved, tz: 'Asia/Kuala_Lumpur', origin: '', origins: [], rmArm: false, toast: '' }, saved); }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  addOrigin() { const o = this.state.origin.trim(); if (!/^https:\/\/[^\s/]+$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o)) { this.say('Use an exact origin like https://example.com'); return; } if (this.state.origins.includes(o)) return; this.setState({ origins: this.state.origins.concat([o]), origin: '' }); }
  renderVals() {
    const st = this.state, v = {}, dirty = st.name !== st.saved.name || st.tone !== st.saved.tone || st.desc !== st.saved.desc;
    ['profile', 'tz', 'widget', 'activity'].forEach((id) => { const on = st.tab === id; v['t_' + id] = String(on); v['go_' + id] = () => { this.setState({ tab: id }); try { history.replaceState(null, '', '#' + id); } catch (e) {} };
      v['ts_' + id] = 'height:42px;padding:0 2px;border:0;background:none;cursor:pointer;font:600 15px Inter,sans-serif;margin-bottom:-1px;border-bottom:2px solid ' + (on ? '#B3182A;color:#141414' : 'transparent;color:#6B6B73'); });
    let prev = ''; try { prev = new Date().toLocaleString('en-GB', { timeZone: st.tz, dateStyle: 'medium', timeStyle: 'short' }) + ' (' + st.tz + ')'; } catch (e) { prev = st.tz; }
    const key = st.origins.length ? 'pk_live_rc_8f2a…41d9' : 'Not issued yet';
    return Object.assign(v, {
      isProfile: st.tab === 'profile', isTz: st.tab === 'tz', isWidget: st.tab === 'widget', isActivity: st.tab === 'activity',
      name: st.name, onName: (e) => this.setState({ name: e.target.value }), tone: st.tone, onTone: (e) => this.setState({ tone: e.target.value }), desc: st.desc, onDesc: (e) => this.setState({ desc: e.target.value }),
      dirty, discard: () => this.setState(st.saved), save: () => { if (!st.name.trim()) return this.say('Give the bot a name.'); this.setState({ saved: { name: st.name, tone: st.tone, desc: st.desc } }); this.say('Saved.'); },
      removeLabel: st.rmArm ? 'Click again to remove' : 'Remove bot', remove: () => { if (!st.rmArm) { this.setState({ rmArm: true }); setTimeout(() => this.setState({ rmArm: false }), 3000); return; } this.setState({ rmArm: false }); this.say('Prototype: ResearchClaw would be removed now.'); },
      tz: st.tz, onTz: (e) => this.setState({ tz: e.target.value }), tzPreview: prev, saveTz: () => this.say('Time zone saved.'),
      origin: st.origin, onOrigin: (e) => this.setState({ origin: e.target.value }), originKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.addOrigin(); } }, addOrigin: () => this.addOrigin(),
      origins: st.origins.map((o) => ({ url: o, rm: () => this.setState({ origins: st.origins.filter((x) => x !== o) }) })),
      keyShown: key, key: st.origins.length ? 'pk_live_rc_8f2a…41d9' : 'YOUR_PUBLISHABLE_KEY',
      copyKey: () => { if (!st.origins.length) return this.say('Add an allowed origin first to issue a key.'); this.say('Publishable key copied.'); },
      terminal: () => this.say('Opens the runtime terminal (demo).'),
      toast: st.toast, toastOn: !!st.toast,
    });
  }
}
