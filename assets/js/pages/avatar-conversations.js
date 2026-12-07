/* ZYI AI Assistant — Conversations — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { q: '', tab: 'all', cur: 'c1', draft: '', toast: '', human: {}, convs: [{"id": "c1", "name": "+60 12-338 ····", "when": "10:42 AM", "first": "7 Dec 2026", "needs": true, "unread": 2, "msgs": [{"who": "u", "text": "Hi, can I book a consultation for next week?", "time": "10:31 AM"}, {"who": "a", "text": "Hello! I can help with that. Which day suits you — Tuesday or Thursday?", "time": "10:31 AM"}, {"who": "u", "text": "Thursday afternoon. Also, how much does it cost?", "time": "10:40 AM"}, {"who": "u", "text": "Can I speak to a person about pricing?", "time": "10:42 AM"}]}, {"id": "c2", "name": "WhatsApp user ···1234", "when": "Yesterday", "first": "9 Sep 2026", "needs": false, "unread": 0, "msgs": [{"who": "u", "text": "What are your opening hours on Saturday?", "time": "3:12 PM"}, {"who": "a", "text": "We’re open 9 AM – 1 PM on Saturdays. Anything else I can help with?", "time": "3:12 PM"}, {"who": "u", "text": "That’s all, thanks!", "time": "3:13 PM"}, {"who": "a", "text": "You’re welcome — have a great weekend!", "time": "3:13 PM"}]}, {"id": "c3", "name": "+60 1X-XXX ····", "when": "Fri", "first": "25 Jul 2026", "needs": true, "unread": 1, "msgs": [{"who": "u", "text": "I was charged twice for my last order.", "time": "4:40 PM"}, {"who": "a", "text": "Sorry about that. I’ve flagged this for the team — a person will follow up here shortly.", "time": "4:41 PM"}, {"who": "u", "text": "Ok, waiting.", "time": "4:43 PM"}]}, {"id": "c4", "name": "+60 17-902 ····", "when": "Thu", "first": "3 Dec 2026", "needs": false, "unread": 0, "msgs": [{"who": "u", "text": "Do you deliver to Penang?", "time": "11:05 AM"}, {"who": "a", "text": "Yes — delivery to Penang takes 2–3 working days.", "time": "11:05 AM"}]}, {"id": "c5", "name": "WhatsApp user ···7714", "when": "1 Dec", "first": "1 Dec 2026", "needs": false, "unread": 0, "msgs": [{"who": "u", "text": "Hello", "time": "9:02 PM"}, {"who": "a", "text": "Hi there! How can I help you today?", "time": "9:02 PM"}, {"who": "u", "text": "Just testing, thanks", "time": "9:03 PM"}]}, {"id": "c6", "name": "+65 8123 ····", "when": "28 Nov", "first": "28 Nov 2026", "needs": false, "unread": 0, "msgs": [{"who": "u", "text": "Is the workshop recorded?", "time": "2:15 PM"}, {"who": "a", "text": "Yes, recordings are shared with registered attendees within 48 hours.", "time": "2:15 PM"}]}] };
  }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2400); }
  componentDidUpdate() { const el = document.getElementById('cv-log'); if (el && this._last !== this.state.cur + ':' + this.cur().msgs.length) { this._last = this.state.cur + ':' + this.cur().msgs.length; el.scrollTop = el.scrollHeight; } }
  cur() { return this.state.convs.find((c) => c.id === this.state.cur) || this.state.convs[0]; }
  send() {
    const t = this.state.draft.trim(); if (!t) return;
    const now = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    this.setState({ draft: '', convs: this.state.convs.map((c) => c.id === this.state.cur ? Object.assign({}, c, { needs: false, msgs: c.msgs.concat([{ who: 'h', text: t, time: now }]) }) : c) });
  }
  renderVals() {
    const st = this.state, q = st.q.trim().toLowerCase();
    const list = st.convs.filter((c) => (st.tab === 'all' || (st.tab === 'needs' ? c.needs : !c.needs)) &&
      (!q || (c.name + ' ' + c.msgs.map((m) => m.text).join(' ')).toLowerCase().includes(q)));
    const sel = this.cur(), isH = !!st.human[sel.id];
    const ini = (n) => n.startsWith('+') ? n.replace(/[^0-9]/g, '').slice(0, 2) : 'WA';
    const tab = (id, label) => ({ label, on: String(st.tab === id), pick: () => this.setState({ tab: id }),
      style: 'flex:1;height:30px;border:0;border-radius:8px;cursor:pointer;font:600 12px Inter,sans-serif;' + (st.tab === id ? 'background:#fff;color:#141414;box-shadow:0 1px 2px rgba(20,20,20,.08)' : 'background:transparent;color:#6B6B73') });
    const needsN = st.convs.filter((c) => c.needs).length;
    return {
      q: st.q, onQ: (e) => this.setState({ q: e.target.value }),
      countText: st.convs.length + ' contacts · ' + needsN + ' need you',
      tabs: [tab('all', 'All'), tab('needs', 'Needs you (' + needsN + ')'), tab('ai', 'AI handled')],
      list: list.map((c) => { const on = c.id === sel.id, last = c.msgs[c.msgs.length - 1];
        return { name: c.name, when: c.when, ini: ini(c.name), needs: c.needs, unread: String(c.unread), hasUnread: c.unread > 0,
          preview: (last.who === 'u' ? '' : last.who === 'h' ? 'You: ' : 'AI: ') + last.text,
          row: 'width:100%;display:flex;gap:12px;align-items:flex-start;padding:12px 10px;border:0;border-radius:12px;cursor:pointer;margin-bottom:2px;' + (on ? 'background:#FCE9EB' : 'background:transparent'),
          pick: () => this.setState({ cur: c.id, draft: '', convs: st.convs.map((x) => x.id === c.id ? Object.assign({}, x, { unread: 0 }) : x) }) }; }),
      none: list.length === 0,
      sel: { name: sel.name, first: sel.first, ini: ini(sel.name) },
      msgs: sel.msgs.map((m) => {
        const me = m.who !== 'u';
        return { text: m.text, time: m.time, who: m.who === 'u' ? sel.name : m.who === 'h' ? 'You' : 'ZYI AI Assistant',
          wrap: 'display:flex;flex-direction:column;gap:4px;max-width:70%;' + (me ? 'align-self:flex-end;align-items:flex-end' : 'align-self:flex-start;align-items:flex-start'),
          bubble: 'padding:10px 14px;border-radius:14px;font-size:14px;line-height:1.5;' + (m.who === 'u' ? 'background:#fff;border:1px solid #ECECEF;color:#141414;border-bottom-left-radius:4px' : m.who === 'h' ? 'background:#141414;color:#fff;border-bottom-right-radius:4px' : 'background:#B3182A;color:#fff;border-bottom-right-radius:4px') };
      }),
      ai: !isH, human: isH,
      modeLabel: isH ? 'You’re replying' : 'AI replying',
      modeStyle: 'font:600 11px Inter,sans-serif;padding:4px 9px;border-radius:999px;' + (isH ? 'background:#F2F2F4;color:#141414' : 'background:#FCE9EB;color:#B3182A'),
      modeBtn: isH ? 'Hand back to AI' : 'Take over',
      modeBtnStyle: 'height:36px;padding:0 14px;border-radius:10px;cursor:pointer;font:600 13px Inter,sans-serif;' + (isH ? 'border:1px solid #E2E2E6;background:#fff;color:#141414' : 'border:0;background:#B3182A;color:#fff'),
      toggleMode: () => { const h = Object.assign({}, st.human); if (isH) delete h[sel.id]; else h[sel.id] = 1; this.setState({ human: h }); this.say(isH ? 'ZYI AI Assistant is replying again.' : 'You’ve taken over this chat. The AI won’t reply until you hand it back.'); },
      draft: st.draft, onDraft: (e) => this.setState({ draft: e.target.value }),
      onKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.send(); } }, send: () => this.send(),
      exportXls: () => this.say('Exported ' + st.convs.length + ' conversations to Excel (demo).'),
      exportPdf: () => this.say('Exported ' + st.convs.length + ' conversations to PDF (demo).'),
      toast: st.toast, toastOn: !!st.toast,
    };
  }
}
