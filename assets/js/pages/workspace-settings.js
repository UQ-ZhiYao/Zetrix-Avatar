/* Zetrix Avatar — Workspace — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { s: 'members' }; }
  renderVals() {
    const s = this.state.s;
    const ns = (id) => 'display:flex;align-items:center;gap:14px;width:calc(100% - 20px);height:40px;margin:0 10px;padding:0 12px;box-sizing:border-box;border:0;border-radius:10px;cursor:pointer;flex:none;font:' + (id === s ? '600' : '500') + ' 14px Inter,sans-serif;color:' + (id === s ? '#B3182A' : '#3A3A40') + ';background:' + (id === s ? '#FCE9EB' : 'transparent');
    return {
      st_members: ns('members'), cur_members: 'members' === s ? 'page' : 'false', go_members: () => this.setState({ s: 'members' }), is_members: 'members' === s,
      st_subs: ns('subs'), cur_subs: 'subs' === s ? 'page' : 'false', go_subs: () => this.setState({ s: 'subs' }), is_subs: 'subs' === s,
      st_billing: ns('billing'), cur_billing: 'billing' === s ? 'page' : 'false', go_billing: () => this.setState({ s: 'billing' }), is_billing: 'billing' === s,
      st_wsset: ns('wsset'), cur_wsset: 'wsset' === s ? 'page' : 'false', go_wsset: () => this.setState({ s: 'wsset' }), is_wsset: 'wsset' === s,
    };
  }
}
