/* Zetrix Avatar — Avatars — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.I = [{"kind": "avatar", "name": "ZYI AI Assistant", "sub": "avatarlabs.si/zy-invest", "href": "avatar-overview.html", "tags": [["APPROVED", "g"], ["PUBLIC \u00b7 APPROVAL", "n"]], "made": "2026-07-18"}, {"kind": "bot", "name": "ResearchClaw", "sub": "AvatarClaw \u00b7 Professional & Precise", "href": "bot-chat.html", "tags": [["RUNNING", "g"], ["1 TASK", "n"]], "made": "2026-12-07"}, {"kind": "bot", "name": "OpsClaw", "sub": "AvatarClaw \u00b7 Sharp & Efficient", "href": "bot-chat.html", "tags": [["STOPPED", "w"], ["3 TASKS", "n"]], "made": "2026-12-05"}]; this.state = { kind: 'all', q: '', sort: 'name', toast: '' };
    try { const h = (window.location.hash || '').slice(1); if (h === 'bots' || h === 'avatars') this.state.kind = h; } catch (e) {} }
  renderVals() {
    const st = this.state, q = st.q.trim().toLowerCase(), TC = {"g": "font-size:10px;font-weight:700;letter-spacing:0.08em;padding:2px 7px;border-radius:6px;color:#1E7A4C;background:#E7F5EE;border:1px solid #BFE3CF", "n": "font-size:10px;font-weight:700;letter-spacing:0.08em;padding:2px 7px;border-radius:6px;color:#55555C;background:#F2F2F4;border:1px solid #E2E2E6", "w": "font-size:10px;font-weight:700;letter-spacing:0.08em;padding:2px 7px;border-radius:6px;color:#9A5B00;background:#FFF4DE;border:1px solid #F3DDAE"};
    const byKind = (k) => this.I.filter((a) => k === 'all' || (k === 'bots' ? a.kind === 'bot' : a.kind === 'avatar'));
    let list = byKind(st.kind).filter((a) => !q || (a.name + ' ' + a.sub).toLowerCase().includes(q));
    list = list.slice().sort((x, y) => st.sort === 'new' ? y.made.localeCompare(x.made) : x.name.localeCompare(y.name));
    const tab = (id, label) => ({ label, count: String(byKind(id).length), on: String(st.kind === id), pick: () => { this.setState({ kind: id }); try { history.replaceState(null, '', id === 'all' ? '#' : '#' + id); } catch (e) {} },
      style: 'height:42px;padding:0 2px;border:0;background:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;font:600 15px Inter,sans-serif;margin-bottom:-1px;border-bottom:2px solid ' + (st.kind === id ? '#B3182A;color:#141414' : 'transparent;color:#6B6B73'),
      countStyle: 'font-size:11px;padding:1px 7px;border-radius:999px;background:' + (st.kind === id ? '#FCE9EB;color:#B3182A' : '#F2F2F4;color:#6B6B73') });
    return {
      kinds: [tab('all', 'All'), tab('avatars', 'AI avatars'), tab('bots', 'Avatar bots')],
      q: st.q, onQ: (e) => this.setState({ q: e.target.value }), sort: st.sort, onSort: (e) => this.setState({ sort: e.target.value }),
      none: list.length === 0,
      items: list.map((a) => ({ name: a.name, sub: a.sub, href: a.href, isAv: a.kind === 'avatar', isBot: a.kind === 'bot', kindLabel: a.kind === 'bot' ? 'Avatar bot' : 'AI avatar',
        tags: a.tags.map(([t, c]) => ({ text: t, style: TC[c] })) })),
      toast: st.toast, toastOn: !!st.toast,
    };
  }
}
