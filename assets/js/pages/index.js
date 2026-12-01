/* Zetrix Avatar — Sign in — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { mode: 'email', showPw: false }; }
  renderVals() {
    const rows = [
      '......a......',
      '......a......',
      '...ooooooo...',
      '.ooooooooooo.',
      'oodddddddddoo',
      'ood.dddd.ddoo',
      'ood.dddd.ddoo',
      'oodddddddddoo',
      'ood.ddddd.doo',
      'oodd.....ddoo',
      'oodddddddddoo',
      '.ooooooooooo.',
      '..ooooooooo..',
      '...ooooooo...',
      '....ooooo....'
    ];
    const ramp = ['#FF3D2E','#FF4630','#FF5032','#FF5A31','#FF6630','#FF722E','#FF7E2C','#FF8A2A','#FF962A','#FBA22C','#F9AE2E','#F8B930','#F8C232','#F8CA36','#F8D23A'];
    const cells = [];
    rows.forEach((r, y) => {
      for (let x = 0; x < r.length; x++) {
        const ch = r[x];
        let bg = 'transparent';
        if (ch === 'o' || ch === 'a') bg = ramp[y];
        else if (ch === 'd') bg = '#6E3B2B';
        else if (ch === '.') bg = 'rgba(20,20,20,0.035)';
        cells.push({ style: 'display:block;width:16px;height:16px;border-radius:4px;background:' + bg });
      }
    });
    const on = 'height:40px;border:0;border-radius:9px;background:#ffffff;color:#141414;font:600 14px Inter,sans-serif;box-shadow:0 1px 3px rgba(20,20,20,0.1);cursor:pointer';
    const off = 'height:40px;border:0;border-radius:9px;background:transparent;color:#55555C;font:500 14px Inter,sans-serif;cursor:pointer';
    const isEmail = this.state.mode === 'email';
    return {
      submit: (e) => { e.preventDefault(); window.location.href = 'workspace.html'; },
      cells,
      isEmail, isPhone: !isEmail,
      emailTabStyle: isEmail ? on : off,
      phoneTabStyle: isEmail ? off : on,
      pickEmail: () => this.setState({ mode: 'email' }),
      pickPhone: () => this.setState({ mode: 'phone' }),
      pwType: this.state.showPw ? 'text' : 'password',
      pwLabel: this.state.showPw ? 'Hide password' : 'Show password',
      togglePw: () => this.setState({ showPw: !this.state.showPw })
    };
  }
}
