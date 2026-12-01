/* ZYI AI Assistant — Test chat — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { toast: '', cur: 0, draft: '', typing: false, chats: [{ title: 'Greeting', msgs: [{ me: true, text: 'hi', time: '8:00 PM' }, { me: false, text: 'Good evening. What can I do for you?', time: '8:00 PM' }] }] }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentDidUpdate() { const l = document.getElementById('tc-log'); if (l) l.scrollTop = l.scrollHeight; }
  send() {
    const st = this.state, t = st.draft.trim(); if (!t) return;
    const now = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const chats = st.chats.map((c, i) => i === st.cur ? { title: c.msgs.length ? c.title : t.slice(0, 28), msgs: c.msgs.concat([{ me: true, text: t, time: now }]) } : c);
    this.setState({ chats, draft: '', typing: true });
    const idx = st.cur;
    setTimeout(() => { const s2 = this.state; this.setState({ typing: false, chats: s2.chats.map((c, i) => i === idx ? { title: c.title, msgs: c.msgs.concat([{ me: false, text: 'Demo reply: in the live app ZYI AI Assistant answers here using its profile, personality and knowledge.', time: now }]) } : c) }); }, 900);
  }
  renderVals() {
    const st = this.state, c = st.chats[st.cur] || { title: 'New chat', msgs: [] };
    return { toast: st.toast, toastOn: !!st.toast, title: c.title, draft: st.draft, typing: st.typing, empty: c.msgs.length === 0,
      chatCount: st.chats.length + (st.chats.length === 1 ? ' chat' : ' chats'),
      chats: st.chats.map((x, i) => { const last = x.msgs[x.msgs.length - 1]; return { title: x.title, preview: last ? last.text : 'No messages yet', color: i === st.cur ? '#B3182A' : '#141414',
        style: 'display:flex;flex-direction:column;gap:3px;padding:12px;border:0;border-radius:10px;text-align:left;cursor:pointer;font-family:Inter,sans-serif;background:' + (i === st.cur ? '#FCE9EB' : 'transparent'),
        pick: () => this.setState({ cur: i, draft: '' }) }; }),
      msgs: c.msgs.map((m) => ({ text: m.text, time: m.time, wrap: 'display:flex;flex-direction:column;gap:4px;max-width:70%;align-self:' + (m.me ? 'flex-end;align-items:flex-end' : 'flex-start;align-items:flex-start'), bubble: 'padding:10px 14px;font-size:14px;line-height:1.5;border-radius:' + (m.me ? '14px 14px 4px 14px;background:#B3182A;color:#fff' : '14px 14px 14px 4px;background:#fff;color:#141414;border:1px solid #ECECEF') })),
      newChat: () => { this.setState({ chats: [{ title: 'New chat', msgs: [] }].concat(st.chats), cur: 0, draft: '' }); },
      clear: () => { this.setState({ chats: st.chats.map((x, i) => i === st.cur ? { title: x.title, msgs: [] } : x) }); this.say('Chat cleared.'); },
      onDraft: (e) => this.setState({ draft: e.target.value }),
      onKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.send(); } }, send: () => this.send() };
  }
}
