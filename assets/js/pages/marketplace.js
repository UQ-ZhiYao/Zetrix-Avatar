/* Zetrix Avatar — Marketplace — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { tab: 'f' }; }
  renderVals() {
    const on = 'height:48px;padding:0 4px;border:0;border-bottom:2px solid #B3182A;background:transparent;color:#B3182A;font:600 14px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;gap:8px';
    const off = 'height:48px;padding:0 4px;border:0;border-bottom:2px solid transparent;background:transparent;color:#55555C;font:500 14px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;gap:8px';
    const t = this.state.tab;
    const av = (bg, fg) => 'width:52px;height:52px;border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;font:800 16px Montserrat,sans-serif;background:' + bg + ';color:' + fg;
    const P = {
      pmx: { initials: 'PM', avStyle: av('#FCE9EB','#B3182A'), name: 'PMX AI', publisher: 'Anwar Ibrahim', desc: 'Prime Minister of Malaysia' },
      cz: { initials: 'CZ', avStyle: av('#FFF1E6','#C2410C'), name: 'CZ', publisher: 'CZ Wong', desc: 'Envisioning the future of agentic AI' },
      ts: { initials: 'TS', avStyle: av('#EEF2FF','#3B4BC8'), name: 'TS Wong', publisher: 'TS Wong', desc: 'CEO Zetrix AI' },
      ay: { initials: 'AY', avStyle: av('#F3E8FF','#7E22CE'), name: 'Ayno', publisher: 'Roh Yoonho', desc: 'Global vibes, no limits. I dance, create, and bring people together.' },
      cl: { initials: 'CL', avStyle: av('#FDF2F8','#BE185D'), name: 'Chloe Lim', publisher: 'Chloe Lim', desc: 'Miss Universe Malaysia 2025' },
      ud: { initials: 'UD', avStyle: av('#E7F5EE','#1E7A4C'), name: 'Ustaz Da’i', publisher: 'Ustaz Da’i', desc: 'Featured on the Marketplace' },
      az: { initials: 'AZ', avStyle: av('#FFF1E6','#C2410C'), name: 'Avatar Zetrix', publisher: 'Avatar Zetrix', desc: 'Official Avatar by Zetrix' },
      ll: { initials: 'LL', avStyle: av('#FDF2F8','#BE185D'), name: 'Lizzie Li', publisher: 'Lizzie Li', desc: 'Miss Universe Hong Kong 2025' }
    };
    const fol = this.state.fol || { 'Avatar Zetrix': 1, 'PMX AI': 1, 'TS Wong': 1, 'Chloe Lim': 1, 'Lizzie Li': 1 };
    const f = (o) => { const on = !!fol[o.name]; return Object.assign({}, o, { on: String(on), second: on ? 'Following' : 'Follow',
      fStyle: 'height:38px;padding:0 14px;border-radius:10px;cursor:pointer;font:600 13px Inter,sans-serif;' + (on ? 'border:1px solid #BFE3CF;background:#E7F5EE;color:#1E7A4C' : 'border:1px solid #E2E2E6;background:#fff;color:#3A3A40'),
      toggle: () => { const n = Object.assign({}, fol); if (on) delete n[o.name]; else n[o.name] = 1; this.setState({ fol: n, toast: (on ? 'Unfollowed ' : 'Following ') + o.name + (on ? '.' : ' — it’s now in Network and Subscription.') }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); } }); };
    const fil = this.state.filter || 'fol';
    const selId = this.state.sel || 'az';
    const big = (o) => o.avStyle.replace('width:52px;height:52px', 'width:72px;height:72px').replace('16px Montserrat', '22px Montserrat');
    const small = (o) => o.avStyle.replace('width:52px;height:52px;border-radius:14px', 'width:44px;height:44px;border-radius:50%').replace('16px Montserrat', '14px Montserrat');
    const reqAv = 'width:52px;height:52px;border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;font:800 16px Montserrat,sans-serif;background:#F2F2F4;color:#3A3A40';
    const all = [
      Object.assign({ id: 'az', kind: 'f' }, P.az), Object.assign({ id: 'pmx', kind: 'f' }, P.pmx), Object.assign({ id: 'ts', kind: 'f' }, P.ts),
      Object.assign({ id: 'cl', kind: 'f' }, P.cl), Object.assign({ id: 'll', kind: 'f' }, P.ll)
    ];
    const tagF = 'font-size:11px;font-weight:600;color:#1E7A4C;background:#E7F5EE;padding:3px 8px;border-radius:999px;flex:none';
    const tagR = 'font-size:11px;font-weight:600;color:#9A5B00;background:#FFF4DE;padding:3px 8px;border-radius:999px;flex:none';
    const row = (on) => 'display:flex;align-items:center;gap:12px;width:100%;padding:12px 18px;border:0;border-left:3px solid ' + (on ? '#B3182A' : 'transparent') + ';background:' + (on ? '#FCE9EB' : '#fff') + ';cursor:pointer;font-family:Inter,sans-serif;text-align:left;border-bottom:1px solid #F4F4F6';
    const netList = all.filter((o) => fil === 'fol').map((o) => Object.assign({}, o, {
      avStyle: small(o), rowStyle: row(o.id === selId),
      sub: o.desc,
      tag: o.kind === 'f' ? 'Following' : 'Request', tagStyle: o.kind === 'f' ? tagF : tagR,
      pick: () => this.setState({ sel: o.id })
    }));
    const s0 = all.find((o) => o.id === selId) || all[0];
    const sel = Object.assign({}, s0, {
      avStyle: small(s0), bigAv: big(s0),
      headerSub: 'Agent by ' + s0.publisher + ' · Following',
      placeholder: 'Message ' + s0.name + '…'
    });
    const chipOn = 'height:32px;padding:0 12px;border-radius:999px;border:1px solid #B3182A;background:#FCE9EB;color:#B3182A;font:600 12px Inter,sans-serif;cursor:pointer';
    const chipOff = 'height:32px;padding:0 12px;border-radius:999px;border:1px solid #E2E2E6;background:#fff;color:#3A3A40;font:500 12px Inter,sans-serif;cursor:pointer';
    const bellOn = 'height:36px;padding:0 12px;border-radius:10px;border:1px solid #B3182A;background:#FCE9EB;color:#B3182A;font:600 13px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;gap:8px';
    const bellOff = 'height:36px;padding:0 12px;border-radius:10px;border:1px solid #E6E6EA;background:#fff;color:#3A3A40;font:600 13px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;gap:8px';
    return {
      isF: t === 'f', isW: t === 'w', isR: t === 'r',
      tF: t === 'f' ? on : off, tW: t === 'w' ? on : off, bellStyle: t === 'r' ? bellOn : bellOff,
      goF: () => this.setState({ tab: 'f' }), goW: () => this.setState({ tab: 'w' }), goR: () => this.setState({ tab: 'r' }),
      toast: this.state.toast || '', toastOn: !!this.state.toast,
      picks: [f(P.pmx), f(P.cz), f(P.ts), f(P.ay), f(P.cl), f(P.ud)],
      netList, listEmpty: netList.length === 0, sel, selIsFollow: true,
      cFol: fil === 'fol' ? chipOn : chipOff, cFwr: fil === 'fwr' ? chipOn : chipOff,
      fFol: () => this.setState({ filter: 'fol' }), fFwr: () => this.setState({ filter: 'fwr' })
    };
  }
}
