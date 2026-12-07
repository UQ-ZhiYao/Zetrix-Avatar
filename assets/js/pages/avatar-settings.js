/* ZYI AI Assistant — Settings — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) {
    super(p);
    const prof = { name: 'ZYI AI Assistant', handle: 'zy-invest', description: 'ZY-Invest Client Assistant', category: 'Company', subcat: 'Finance & Accounting', archetype: 'Mysterious Minimalist', personality: 'Tech enthusiast and digital nomad who shares AI insights, travel moments, and creative experiments with an upbeat, curious tone.' };
    this.state = {
      sec: Component._secFromHash(), toast: '',
      prof, draft: null, qOpen: false, answers: {}, qWhen: 'Completed Jul 18, 2026 · 1:43 PM',
      vis: 2, visSaved: 2, safe: 0, safePub: 0, safeIsDraft: false, safeIn: '', safeOut: '',
      files: [], duText: '', duKeep: 'Permanent',
      updates: [{ id: 1, when: 'Jul 18, 2026 · 1:36 PM', keep: 'Permanent', text: 'Sample update: this week we published a new market outlook for our clients…' }],
      vFile: '', vTranscript: '', vSaved: null, langs: { Auto: true },
      wa: 'idle', anDate: '2026-07-18', tz: 'UTC', tzSaved: 'UTC', del: 'idle'
    };
  }
  static _secFromHash() { try { const h = (window.location.hash || '').slice(1); return ['profile', 'privacy', 'knowledge', 'voice', 'wa', 'an', 'settings'].includes(h) ? h : 'profile'; } catch (e) { return 'profile'; } }
  componentDidMount() { this._onHash = () => { const h = Component._secFromHash(); if (h !== this.state.sec) this.setState({ sec: h, del: 'idle' }); }; window.addEventListener('hashchange', this._onHash); }
  say(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  renderVals() {
    const st = this.state, sec = st.sec;
    const QS = [["Personal background", ["Where were you born and where did you grow up?", "Where do you currently live?", "What is your profession or field of work?", "What did you study in school or university?", "What is a typical day like for you?", "What kind of environment do you enjoy living in (city, nature, quiet areas, etc)?"]], ["Family & relationships", ["Do you have siblings? If yes, tell us about them.", "Are you close with your family?", "What role does family play in your life?", "Are there people who have strongly influenced who you are today?", "Do you prefer spending time with a small group of close friends or a large social circle?"]], ["Hobbies & interests", ["What are your hobbies?", "What activities do you enjoy doing in your free time?", "What topics or subjects are you most interested in learning about?", "What is something you could talk about for hours?"]]];
    const SUBCATS = ['None','Customer Service','E-Commerce','Education','Entertainment & Media','Finance & Accounting','Food & Beverage','Government Services','HR & Payroll','Healthcare','IT & Tech Support','Insurance','Legal & Compliance','Lifestyle & Wellness','Logistics & Supply Chain','Political Figures','Sales & Marketing','Tax & Audit','Travel & Hospitality','Others'];
    const ARCHS = ['Thought Leader','AI Futurist','Motivational Leader','Mysterious Minimalist','Confident Trendsetter','Relatable Everyday','Wholesome & Comforting','Luxury Lifestyle Icon','Edgy Rebel','Playful & Flirty','Soft Romantic','Viral Entertainer'];
    const VIS = [['Private', 'Only members of this workspace can find and chat with it.'], ['Public', 'Anyone on the Marketplace can find it and start a chat.'], ['Public — creator approval', 'Anyone can find it, but other agents need your approval before chatting.']];
    const SAFE = [['Standard', 'Built-in protection for most public avatars.', true], ['Strict', 'Tighter built-in protection for sensitive topics.', false], ['Custom', 'Write your own prompts for messages and replies.', false]];
    const LANGS = ['Auto', 'English', 'Bahasa Melayu', '中文', 'தமிழ்'];
    const TZS = ['UTC', 'Asia/Kuala_Lumpur', 'Asia/Singapore', 'Asia/Hong_Kong', 'Asia/Jakarta', 'Australia/Brisbane', 'Europe/London', 'America/New_York'];
    const chip = (on) => 'height:34px;padding:0 12px;border-radius:999px;cursor:pointer;font:' + (on ? '600' : '500') + ' 13px Inter,sans-serif;border:1px solid ' + (on ? '#B3182A' : '#E2E2E6') + ';background:' + (on ? '#FCE9EB' : '#fff') + ';color:' + (on ? '#B3182A' : '#3A3A40');
    const tile = (on) => 'display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:12px;text-align:left;cursor:pointer;font-family:Inter,sans-serif;border:' + (on ? '2px solid #B3182A' : '1px solid #E2E2E6') + ';background:' + (on ? '#FFF7F8' : '#fff');
    const radio = (on) => 'width:16px;height:16px;border-radius:50%;flex:none;box-sizing:border-box;border:' + (on ? '5px solid #B3182A' : '2px solid #D0D0D6');
    const seg = (on) => 'height:32px;padding:0 12px;border:0;border-radius:8px;cursor:pointer;font:' + (on ? '600' : '500') + ' 13px Inter,sans-serif;background:' + (on ? '#fff' : 'transparent') + ';color:' + (on ? '#141414' : '#55555C') + ';box-shadow:' + (on ? '0 1px 2px rgba(0,0,0,.08)' : 'none');
    const pill = (txt, ok) => 'font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;white-space:nowrap;' + (ok ? 'color:#1E7A4C;background:#E7F5EE' : 'color:#9A5B00;background:#FFF4DE');
    const rs = (id) => 'display:flex;align-items:center;gap:14px;width:calc(100% - 20px);height:40px;margin:0 10px;padding:0 12px;box-sizing:border-box;border:0;border-radius:10px;cursor:pointer;flex:none;font:' + (id === sec ? '600' : '500') + ' 14px Inter,sans-serif;color:' + (id === sec ? '#B3182A' : '#3A3A40') + ';background:' + (id === sec ? '#FCE9EB' : 'transparent');
    const v = {};
    ["profile", "privacy", "knowledge", "voice", "wa", "an", "settings"].forEach((id) => { v['st_' + id] = rs(id); v['cur_' + id] = id === sec ? 'page' : 'false'; v['go_' + id] = () => { this.setState({ sec: id, del: 'idle' }); try { history.replaceState(null, '', '#' + id); } catch (e) {} }; v['is_' + id] = id === sec; });
    const d = st.draft || st.prof;
    const upd = (k) => (e) => this.setState({ draft: Object.assign({}, st.draft, { [k]: e.target.value }) });
    let n = 0; const questions = [];
    QS.forEach(([group, qs]) => qs.forEach((text, i) => { n += 1; const id = 'q' + n; questions.push({ id, n, text, group, first: i === 0, answer: st.answers[id] || '', onInput: (e) => this.setState({ answers: Object.assign({}, st.answers, { [id]: e.target.value }) }) }); }));
    const fmt = (tz) => { try { return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: tz }).format(new Date()) + ' (' + tz + ')'; } catch (e) { return tz; } };
    const fileSize = (b) => b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
    const safeDirty = st.safe !== st.safePub || st.safeIsDraft;
    return Object.assign(v, {
      toast: st.toast, toastOn: !!st.toast,
      prof: st.prof, draft: d, pView: !st.draft, pEditing: !!st.draft,
      pEdit: () => this.setState({ draft: Object.assign({}, st.prof) }),
      pCancel: () => this.setState({ draft: null }),
      pSave: () => { if (!d.name.trim()) { this.say('Name can’t be empty.'); return; } this.setState({ prof: Object.assign({}, d), draft: null }); this.say('Profile saved.'); },
      onName: upd('name'), onHandle: upd('handle'), onDesc: upd('description'), onSub: upd('subcat'), onPers: upd('personality'),
      cats: ['Public', 'Company', 'Social', 'Premium'].map((c) => ({ label: c, style: chip(d.category === c), pick: () => this.setState({ draft: Object.assign({}, st.draft, { category: c }) }) })),
      archs: ARCHS.map((a) => ({ label: a, style: chip(d.archetype === a), pick: () => this.setState({ draft: Object.assign({}, st.draft, { archetype: a }) }) })),
      subcats: SUBCATS,
      questions, qOpen: st.qOpen, qClosed: !st.qOpen, qDone: 15, qWhen: st.qWhen,
      qToggle: () => this.setState({ qOpen: !st.qOpen }),
      qSave: () => { this.setState({ qOpen: false, qWhen: 'Updated just now' }); this.say('Answers saved. Your personality model will refresh shortly.'); },
      visOpts: VIS.map(([label, desc], i) => ({ label, desc, style: tile(i === st.vis), radio: radio(i === st.vis), pick: () => this.setState({ vis: i }) })),
      visHint: 'Saved mode: ' + VIS[st.visSaved][0] + (st.vis !== st.visSaved ? ' · unsaved change' : ''),
      visClean: st.vis === st.visSaved ? 'true' : null,
      visBtn: (st.vis === st.visSaved ? 'opacity:.45;cursor:default;' : '') + 'height:40px;padding:0 16px;border-radius:10px;border:0;background:#B3182A;color:#fff;font:600 14px Inter,sans-serif;cursor:pointer',
      visSave: () => { if (st.vis === st.visSaved) return; this.setState({ visSaved: st.vis }); this.say('Visibility set to ' + VIS[st.vis][0] + '.'); },
      safeOpts: SAFE.map(([label, desc, rec], i) => ({ label, desc, style: tile(i === st.safe), radio: radio(i === st.safe), recStyle: rec ? 'font-size:11px;font-weight:600;color:#1E7A4C;background:#E7F5EE;padding:2px 8px;border-radius:999px' : 'display:none', pick: () => this.setState({ safe: i }) })),
      isCustom: st.safe === 2, safeIn: st.safeIn, safeOut: st.safeOut,
      onSafeIn: (e) => this.setState({ safeIn: e.target.value }), onSafeOut: (e) => this.setState({ safeOut: e.target.value }),
      safeStatus: safeDirty ? 'Draft — not live' : 'Published · ' + SAFE[st.safePub][0], safeStatusStyle: pill('', !safeDirty),
      safeDraft: () => { this.setState({ safeIsDraft: true }); this.say('Safety saved as a draft. Publish it to make it live.'); },
      safePublish: () => { if (st.safe === 2 && !st.safeIn.trim() && !st.safeOut.trim()) { this.say('Add at least one custom prompt before publishing.'); return; } this.setState({ safePub: st.safe, safeIsDraft: false }); this.say(SAFE[st.safe][0] + ' safety is now live.'); },
      testConsole: () => this.say('The test console opens Test chat with the draft safety settings.'),
      files: st.files.map((f, i) => Object.assign({}, f, { remove: () => { const a = st.files.slice(); a.splice(i, 1); this.setState({ files: a }); this.say(f.name + ' removed.'); } })),
      noFiles: st.files.length === 0,
      onFiles: (e) => { const list = Array.from(e.target.files || []); if (!list.length) return; const room = 15 - st.files.length; const add = list.slice(0, room).map((f) => ({ name: f.name, size: fileSize(f.size), when: 'just now' })); this.setState({ files: st.files.concat(add) }); e.target.value = ''; this.say(add.length + ' document' + (add.length === 1 ? '' : 's') + ' added' + (list.length > room ? ' (15-file limit reached)' : '') + '.'); },
      duText: st.duText, onDu: (e) => this.setState({ duText: e.target.value }),
      du24: () => this.setState({ duKeep: '24 hours' }), duPerm: () => this.setState({ duKeep: 'Permanent' }),
      du24Style: seg(st.duKeep === '24 hours'), duPermStyle: seg(st.duKeep === 'Permanent'),
      duPost: () => { const t = st.duText.trim(); if (!t) { this.say('Write something first.'); return; } this.setState({ duText: '', updates: [{ id: Date.now(), when: 'Just now', keep: st.duKeep, text: t }].concat(st.updates) }); this.say('Update posted.'); },
      updates: st.updates.map((u) => Object.assign({}, u, { remove: () => this.setState({ updates: st.updates.filter((x) => x.id !== u.id) }) })),
      vStatus: st.vSaved ? 'Saved: ' + st.vSaved + ' · callers hear your cloned voice.' : 'No voice sample yet. Audio and transcript must be added together.',
      vFileLabel: st.vFile || 'Choose an audio file', vTranscript: st.vTranscript, vSaved: !!st.vSaved,
      onAudio: (e) => { const f = (e.target.files || [])[0]; if (f) this.setState({ vFile: f.name }); },
      onTr: (e) => this.setState({ vTranscript: e.target.value }),
      vSave: () => { if (!st.vFile || !st.vTranscript.trim()) { this.say('Add both the audio file and its transcript.'); return; } this.setState({ vSaved: st.vFile }); this.say('Voice sample saved.'); },
      vRemove: () => { this.setState({ vSaved: null, vFile: '', vTranscript: '' }); this.say('Voice sample removed.'); },
      langs: LANGS.map((l) => ({ label: l, on: String(!!st.langs[l]), style: chip(!!st.langs[l]), toggle: () => { const m = Object.assign({}, st.langs, { [l]: !st.langs[l] }); if (!Object.values(m).some(Boolean)) m.Auto = true; this.setState({ langs: m }); } })),
      waIdle: st.wa === 'idle', waPairing: st.wa === 'pairing', waOn: st.wa === 'on',
      waBadge: st.wa === 'on' ? 'Connected' : 'Not connected', waBadgeStyle: pill('', st.wa === 'on'),
      waStart: () => this.setState({ wa: 'pairing' }), waCancel: () => this.setState({ wa: 'idle' }),
      waDone: () => { this.setState({ wa: 'on' }); this.say('WhatsApp connected.'); }, waOff: () => { this.setState({ wa: 'idle' }); this.say('WhatsApp disconnected.'); },
      anDate: st.anDate, onAnDate: (e) => this.setState({ anDate: e.target.value }),
      anDownload: () => this.say('Report for ' + st.anDate + ' opens as a PDF in a new tab.'),
      reverify: () => this.say('Re-verification opens MyDigital ID in a new window.'),
      tz: st.tz, tzs: TZS, onTz: (e) => this.setState({ tz: e.target.value }),
      tzDevice: () => { const z = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; this.setState({ tz: TZS.indexOf(z) >= 0 ? z : st.tz }); if (TZS.indexOf(z) < 0) this.say('Your device zone (' + z + ') isn’t in this short list.'); },
      tzUtc: () => this.setState({ tz: 'UTC' }),
      tzServer: fmt('UTC'), tzLocal: fmt(st.tz),
      tzSave: () => { this.setState({ tzSaved: st.tz }); this.say('Time zone set to ' + st.tz + '.'); },
      delIdle: st.del === 'idle', delAsking: st.del === 'ask',
      delAsk: () => this.setState({ del: 'ask' }), delCancel: () => this.setState({ del: 'idle' }),
      delConfirm: () => { this.setState({ del: 'idle' }); this.say('Prototype only — the avatar was not deleted.'); }
    });
  }
}
