/* Zetrix Avatar — Billing & usage — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { plan: 'free', confirm: '', card: '', toast: '', bd: { name: 'Zhi Yao Ng', email: '', company: '', tax: '', address: '' }, payments: [] }; }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2800); }
  renderVals() {
    const st = this.state, pro = st.plan === 'pro';
    const tagOn = 'align-self:flex-start;font-size:11px;font-weight:700;letter-spacing:.06em;color:#1E7A4C;background:#E7F5EE;padding:2px 8px;border-radius:6px';
    const bd = (k) => (e) => this.setState({ bd: Object.assign({}, st.bd, { [k]: e.target.value }) });
    const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return {
      toast: st.toast, toastOn: !!st.toast,
      planName: pro ? 'Pro' : 'Free',
      planNote: pro ? 'Renews monthly. Cancel anytime.' : 'Subscribe to unlock AvatarClaw and paid AI allowances.',
      budget: pro ? '[Allowance]' : '—',
      budgetNote: pro ? 'Active for this billing period.' : 'Metered AI usage is included with paid plans.',
      nextAmt: pro ? '[Pro price]' : 'RM 0',
      nextNote: pro ? 'Charged on the 1st of next month to ' + (st.card || 'your card') + '.' : 'No paid plan, so nothing is due.',
      aiUsed: pro ? '0' : '—', aiLimit: pro ? ' / [Allowance]' : ' · paid plans only',
      aiBar: 'display:block;height:100%;width:0;background:#B3182A',
      aiNote: pro ? 'Shared by Avatar Chat and Avatar Bot across this workspace.' : 'Upgrade to Pro to get a shared AI budget.',
      isFree: !pro, isPro: pro, freeTag: pro ? 'display:none' : tagOn, proTag: pro ? tagOn : 'display:none',
      confirmUp: st.confirm === 'up', confirmDown: st.confirm === 'down',
      askUpgrade: () => { if (!st.card) { this.say('Add a payment method first.'); return; } this.setState({ confirm: 'up' }); },
      askCancel: () => this.setState({ confirm: 'down' }),
      closeConfirm: () => this.setState({ confirm: '' }),
      doUpgrade: () => { this.setState({ plan: 'pro', confirm: '', payments: [{ date: today, desc: 'Pro plan · monthly', amount: '[Pro price]' }].concat(st.payments) }); this.say('Prototype: you’re on Pro. No real payment was made.'); },
      doCancel: () => { this.setState({ plan: 'free', confirm: '' }); this.say('Pro cancelled. It stays active until the end of the billing period.'); },
      noCard: !st.card, hasCard: !!st.card, cardLabel: st.card || 'your card',
      addCard: () => { this.setState({ card: 'Visa ending 4242 (test)' }); this.say('Prototype: in the live app this opens the payment provider’s secure page.'); },
      removeCard: () => { if (pro) { this.say('Cancel Pro before removing your only payment method.'); return; } this.setState({ card: '' }); },
      bd: st.bd, onBdName: bd('name'), onBdEmail: bd('email'), onBdCo: bd('company'), onBdTax: bd('tax'), onBdAddr: bd('address'),
      saveBd: () => { if (!st.bd.name.trim()) { this.say('Billing name is required.'); return; } if (st.bd.email && st.bd.email.indexOf('@') < 1) { this.say('Check the invoice email.'); return; } this.say('Billing details saved.'); },
      noPay: st.payments.length === 0,
      payments: st.payments.map((p) => Object.assign({}, p, { dl: () => this.say('The invoice PDF opens in a new tab.') }))
    };
  }
}
