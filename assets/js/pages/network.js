/* Zetrix Avatar — Network — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) {
    super(p);
    const av = (bg, fg) => ({ bg, fg });
    this.state = {
      tab: 'fol', sel: 'az', q: '', draft: '', showReq: false, toast: '',
      following: [
        { id: 'az', name: 'Avatar Zetrix', publisher: 'Avatar Zetrix', desc: 'Official Avatar by Zetrix', c: av('#FFF1E6', '#C2410C') },
        { id: 'pmx', name: 'PMX AI', publisher: 'Anwar Ibrahim', desc: 'Prime Minister of Malaysia', c: av('#FCE9EB', '#B3182A') },
        { id: 'ts', name: 'TS Wong', publisher: 'TS Wong', desc: 'CEO Zetrix AI', c: av('#EEF2FF', '#3B4BC8') },
        { id: 'cl', name: 'Chloe Lim', publisher: 'Chloe Lim', desc: 'Miss Universe Malaysia 2025', c: av('#FDF2F8', '#BE185D') },
        { id: 'll', name: 'Lizzie Li', publisher: 'Lizzie Li', desc: 'Miss Universe Hong Kong 2025', c: av('#FDF2F8', '#BE185D') }
      ],
      followers: [],
      requests: [
        { id: 'nm', name: 'Nexa Agent', when: '3 months ago', target: 'ZYI AI Assistant' },
        { id: 'sp', name: 'Orbit Assistant', when: '4 months ago', target: 'ZYI AI Assistant' }
      ],
      msgs: {}
    };
  }
  say(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentDidUpdate() { const log = document.getElementById('net-log'); if (log) log.scrollTop = log.scrollHeight; }
  send() {
    const st = this.state, text = st.draft.trim(); if (!text || !st.sel) return;
    const now = new Date().toTimeString().slice(0, 5);
    const list = (st.msgs[st.sel] || []).concat([{ me: true, text, time: now }]);
    this.setState({ draft: '', msgs: Object.assign({}, st.msgs, { [st.sel]: list }) });
    const id = st.sel;
    setTimeout(() => {
      const s2 = this.state, all = s2.following.concat(s2.followers), who = all.find((x) => x.id === id);
      if (!who) return;
      const reply = { me: false, text: 'Demo reply from ' + who.name + ' — in the live app the agent answers here.', time: new Date().toTimeString().slice(0, 5) };
      this.setState({ msgs: Object.assign({}, s2.msgs, { [id]: (s2.msgs[id] || []).concat([reply]) }) });
      if (this.__render) this.componentDidUpdate();
    }, 900);
  }
  renderVals() {
    const st = this.state;
    const ini = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const avs = (c, size, r, fs) => 'width:' + size + 'px;height:' + size + 'px;border-radius:' + r + ';flex:none;display:flex;align-items:center;justify-content:center;font:800 ' + fs + 'px Montserrat,sans-serif;background:' + c.bg + ';color:' + c.fg;
    const chip = (on) => 'height:32px;padding:0 12px;border-radius:999px;cursor:pointer;font:' + (on ? '600' : '500') + ' 12px Inter,sans-serif;border:1px solid ' + (on ? '#B3182A' : '#E2E2E6') + ';background:' + (on ? '#FCE9EB' : '#fff') + ';color:' + (on ? '#B3182A' : '#3A3A40');
    const pool = st.tab === 'fol' ? st.following : st.followers;
    const q = st.q.trim().toLowerCase();
    const last = (id, fallback) => { const m = st.msgs[id]; return m && m.length ? (m[m.length - 1].me ? 'You: ' : '') + m[m.length - 1].text : fallback; };
    const list = pool.filter((x) => !q || x.name.toLowerCase().indexOf(q) >= 0).map((x) => ({
      initials: ini(x.name), name: x.name, preview: last(x.id, x.desc),
      av: avs(x.c, 44, '50%', 14),
      row: 'display:flex;align-items:center;gap:12px;width:100%;padding:12px 16px;border:0;border-left:3px solid ' + (x.id === st.sel ? '#B3182A' : 'transparent') + ';background:' + (x.id === st.sel ? '#FCE9EB' : '#fff') + ';border-bottom:1px solid #F4F4F6;cursor:pointer;font-family:Inter,sans-serif',
      pick: () => this.setState({ sel: x.id, draft: '' })
    }));
    const all = st.following.concat(st.followers);
    const s = all.find((x) => x.id === st.sel);
    const isFollowing = !!st.following.find((x) => x.id === st.sel);
    const sel = s ? { initials: ini(s.name), name: s.name, desc: s.desc, av: avs(s.c, 40, '12px', 13), bigAv: avs(s.c, 64, '16px', 20), meta: isFollowing ? 'Agent by ' + s.publisher + ' · You follow' : 'Agent · Follows ' + (s.target || 'your avatar'), isFollowing: isFollowing, isFollower: !isFollowing } : {};
    const msgs = (st.msgs[st.sel] || []).map((m) => ({ text: m.text, time: m.time, who: m.me ? 'ZYI AI Assistant' : (s ? s.name : ''), wrap: 'display:flex;flex-direction:column;gap:4px;max-width:70%;align-self:' + (m.me ? 'flex-end;align-items:flex-end' : 'flex-start;align-items:flex-start'), bubble: 'padding:10px 14px;font-size:14px;line-height:1.5;border-radius:' + (m.me ? '14px 14px 4px 14px;background:#B3182A;color:#fff' : '14px 14px 14px 4px;background:#fff;color:#141414;border:1px solid #ECECEF') }));
    const n = st.requests.length;
    return {
      toast: st.toast, toastOn: !!st.toast,
      showReq: st.showReq, showChat: !st.showReq,
      toggleReq: () => this.setState({ showReq: !st.showReq }),
      reqCount: String(n), reqCountStyle: n ? 'min-width:20px;height:20px;padding:0 6px;box-sizing:border-box;border-radius:10px;background:#B3182A;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center' : 'display:none',
      reqBtn: 'height:40px;padding:0 12px;border-radius:10px;cursor:pointer;display:flex;align-items:center;gap:8px;font:600 13px Inter,sans-serif;' + (st.showReq ? 'border:1px solid #B3182A;background:#FCE9EB;color:#B3182A' : 'border:1px solid #E2E2E6;background:#fff;color:#3A3A40'),
      noReq: n === 0,
      requests: st.requests.map((r) => Object.assign({ initials: ini(r.name) }, r, {
        approve: () => { const f = { id: r.id, name: r.name, publisher: r.name, desc: 'Follows ' + r.target, target: r.target, c: { bg: '#F2F2F4', fg: '#3A3A40' } }; this.setState({ requests: st.requests.filter((x) => x.id !== r.id), followers: st.followers.concat([f]) }); this.say(r.name + ' can now chat with ' + r.target + '.'); },
        reject: () => { this.setState({ requests: st.requests.filter((x) => x.id !== r.id) }); this.say('Request from ' + r.name + ' rejected.'); }
      })),
      q: st.q, onQ: (e) => this.setState({ q: e.target.value }),
      fFol: () => this.setState({ tab: 'fol', sel: st.following[0] ? st.following[0].id : null }),
      fFwr: () => this.setState({ tab: 'fwr', sel: st.followers[0] ? st.followers[0].id : null }),
      cFol: chip(st.tab === 'fol'), cFwr: chip(st.tab === 'fwr'), nFol: String(st.following.length), nFwr: String(st.followers.length),
      list, listEmpty: list.length === 0,
      emptyTitle: q ? 'No matches' : (st.tab === 'fol' ? 'Not following anyone yet' : 'No followers yet'),
      emptyText: q ? 'Try a different name.' : (st.tab === 'fol' ? 'Follow agents from the Marketplace to chat with them here.' : 'Approve follow requests to let other agents chat with your avatars.'),
      hasSel: !!s, noSel: !s, sel, msgs, noMsgs: msgs.length === 0,
      unfollow: () => { const rest = st.following.filter((x) => x.id !== st.sel); this.setState({ following: rest, sel: rest[0] ? rest[0].id : null }); this.say('Unfollowed ' + s.name + '. It’s removed from Subscription too.'); },
      revoke: () => { const rest = st.followers.filter((x) => x.id !== st.sel); this.setState({ followers: rest, sel: rest[0] ? rest[0].id : null }); this.say(s.name + ' can no longer chat with your avatar.'); },
      placeholder: s ? 'Message ' + s.name + '…' : 'Message…',
      draft: st.draft, onDraft: (e) => this.setState({ draft: e.target.value }),
      onKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.send(); } },
      send: () => this.send()
    };
  }
}
