/* ZYI AI Assistant — Test chat — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { toast: '', cur: 0, draft: '', typing: false, chats: [{ title: 'Greeting', named: true, created: '30 Nov 2026 · 8:00 PM', msgs: [{ me: true, text: 'hi', time: '8:00 PM' }, { me: false, text: 'Good evening. What can I do for you?', time: '8:00 PM' }] }] }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  stamp() { const d = new Date(); return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
  componentDidUpdate() { const l = document.getElementById('tc-log'); if (l) l.scrollTop = l.scrollHeight; }
  send() {
    const st = this.state, t = st.draft.trim(); if (!t) return;
    const now = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const chats = st.chats.map((c, i) => i === st.cur ? Object.assign({}, c, { title: (c.named || c.msgs.length) ? c.title : t.slice(0, 40), msgs: c.msgs.concat([{ me: true, text: t, time: now }]) }) : c);
    this.setState({ chats, draft: '', typing: true });
    const idx = st.cur;
    setTimeout(() => { const s2 = this.state; this.setState({ typing: false, chats: s2.chats.map((c, i) => i === idx ? Object.assign({}, c, { msgs: c.msgs.concat([{ me: false, text: 'Demo reply: in the live app ZYI AI Assistant answers here using its profile, personality and knowledge.', time: now }]) }) : c) }); }, 900);
  }
  renderVals() {
    const st = this.state, c = st.chats[st.cur] || { title: 'New chat', created: '', msgs: [] };
    return { toast: st.toast, toastOn: !!st.toast, title: c.title, createdAt: c.created, draft: st.draft, typing: st.typing, empty: c.msgs.length === 0,
      chatCount: st.chats.length + (st.chats.length === 1 ? ' chat' : ' chats'),
      chats: st.chats.map((x, i) => { return { title: x.title, created: x.created, color: i === st.cur ? '#B3182A' : '#141414',
        style: 'display:flex;flex-direction:column;gap:3px;width:100%;min-width:0;box-sizing:border-box;padding:12px;border:0;border-radius:10px;text-align:left;cursor:pointer;font-family:Inter,sans-serif;background:' + (i === st.cur ? '#FCE9EB' : 'transparent'),
        pick: () => this.setState({ cur: i, draft: '' }) }; }),
      msgs: c.msgs.map((m) => ({ text: m.text, time: m.time, wrap: 'display:flex;flex-direction:column;gap:4px;max-width:70%;align-self:' + (m.me ? 'flex-end;align-items:flex-end' : 'flex-start;align-items:flex-start'), bubble: 'padding:10px 14px;font-size:14px;line-height:1.5;border-radius:' + (m.me ? '14px 14px 4px 14px;background:#B3182A;color:#fff' : '14px 14px 14px 4px;background:#fff;color:#141414;border:1px solid #ECECEF') })),
      newChat: () => { this.setState({ chats: [{ title: 'New chat', named: false, created: this.stamp(), msgs: [] }].concat(st.chats), cur: 0, draft: '' }); },
      clear: () => { this.setState({ chats: st.chats.map((x, i) => i === st.cur ? Object.assign({}, x, { msgs: [] }) : x) }); this.say('Chat cleared.'); },
      onTitle: (e) => { const v = e.target.value; this.setState({ chats: st.chats.map((x, i) => i === st.cur ? Object.assign({}, x, { title: v, named: true }) : x) }); },
      onTitleKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); if (!e.target.value.trim()) this.setState({ chats: this.state.chats.map((x, i) => i === this.state.cur ? Object.assign({}, x, { title: 'Untitled chat' }) : x) }); else this.say('Chat renamed.'); } },
      onDraft: (e) => this.setState({ draft: e.target.value }),
      onKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.send(); } }, send: () => this.send() };
  }
}
