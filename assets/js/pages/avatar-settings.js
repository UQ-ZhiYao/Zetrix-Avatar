/* ZYI AI Assistant — Settings — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { sec: 'profile' }; }
  renderVals() {
    const sec = this.state.sec;
    const rs = (id) => 'display:flex;align-items:center;gap:14px;width:calc(100% - 20px);height:40px;margin:0 10px;padding:0 12px;box-sizing:border-box;border:0;border-radius:10px;cursor:pointer;flex:none;font:' + (id === sec ? '600' : '500') + ' 14px Inter,sans-serif;color:' + (id === sec ? '#B3182A' : '#3A3A40') + ';background:' + (id === sec ? '#FCE9EB' : 'transparent');
    return {
      st_profile: rs('profile'), cur_profile: 'profile' === sec ? 'page' : 'false', go_profile: () => this.setState({ sec: 'profile' }),
      st_privacy: rs('privacy'), cur_privacy: 'privacy' === sec ? 'page' : 'false', go_privacy: () => this.setState({ sec: 'privacy' }),
      st_pers: rs('pers'), cur_pers: 'pers' === sec ? 'page' : 'false', go_pers: () => this.setState({ sec: 'pers' }),
      st_safe: rs('safe'), cur_safe: 'safe' === sec ? 'page' : 'false', go_safe: () => this.setState({ sec: 'safe' }),
      st_kb: rs('kb'), cur_kb: 'kb' === sec ? 'page' : 'false', go_kb: () => this.setState({ sec: 'kb' }),
      st_daily: rs('daily'), cur_daily: 'daily' === sec ? 'page' : 'false', go_daily: () => this.setState({ sec: 'daily' }),
      st_voice: rs('voice'), cur_voice: 'voice' === sec ? 'page' : 'false', go_voice: () => this.setState({ sec: 'voice' }),
      st_wa: rs('wa'), cur_wa: 'wa' === sec ? 'page' : 'false', go_wa: () => this.setState({ sec: 'wa' }),
      st_an: rs('an'), cur_an: 'an' === sec ? 'page' : 'false', go_an: () => this.setState({ sec: 'an' }),
      st_settings: rs('settings'), cur_settings: 'settings' === sec ? 'page' : 'false', go_settings: () => this.setState({ sec: 'settings' }),
      sProfile: sec === 'profile', sPriv: sec === 'privacy', sPers: sec === 'pers', sSafe: sec === 'safe', sKb: sec === 'kb', sDaily: sec === 'daily',
      sVoice: sec === 'voice', sWa: sec === 'wa', sAn: sec === 'an', sKyc: sec === 'settings', sTz: sec === 'settings', tzGap: '40px'
    };
  }
}
