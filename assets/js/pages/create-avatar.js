/* Zetrix Avatar — Create avatar — page logic. Rendered by assets/js/dc-lite.js. */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { step: 1, type: 'ai', arch: 0, biz: 6, safety: 0, tone: 0, like: false, post: false, terms: false }; }
  renderVals() {
    const st = this.state, step = st.step, isAI = st.type === 'ai';
    const chip = (on) => 'height:36px;padding:0 14px;border-radius:999px;cursor:pointer;font:' + (on ? '600' : '500') + ' 13px Inter,sans-serif;border:1px solid ' + (on ? '#B3182A' : '#E2E2E6') + ';background:' + (on ? '#FCE9EB' : '#fff') + ';color:' + (on ? '#B3182A' : '#3A3A40');
    const tile = (on) => 'display:flex;flex-direction:column;gap:6px;padding:16px;border-radius:12px;text-align:left;cursor:pointer;font-family:Inter,sans-serif;border:' + (on ? '2px solid #B3182A' : '1px solid #E2E2E6') + ';background:' + (on ? '#FFF7F8' : '#fff');
    const archNames = ['Thought Leader','AI Futurist','Motivational Leader','Mysterious Minimalist','Confident Trendsetter','Relatable Everyday','Wholesome & Comforting','Luxury Lifestyle Icon','Edgy Rebel','Playful & Flirty','Soft Romantic','Viral Entertainer'];
    const bizList = [['Restaurant / F&B','Menus, reservations and orders'],['E-commerce','Product discovery and order support'],['Property','Enquiries, leads and viewings'],['Clinic','Service info and appointments'],['Hotel & Accommodation','Stay enquiries and guest support'],['Travel Agency','Packages and consultations'],['Other business','Pick a classification']];
    const toneList = ['Friendly','Professional','Technical'];
    const safeList = [['Standard','Built-in protection level for most public avatars.',true],['Custom','Write your own safety prompts for messages and replies.',false]];
    const steps = {};
    [1,2,3,4].forEach((i) => {
      const done = i < step, cur = i === step;
      steps['s' + i + 'Row'] = 'display:flex;align-items:center;gap:12px;width:100%;padding:12px;border:0;border-radius:10px;cursor:pointer;font-family:Inter,sans-serif;background:' + (cur ? '#FCE9EB' : 'transparent');
      steps['s' + i + 'Dot'] = 'width:28px;height:28px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font:700 13px Inter,sans-serif;' + (done ? 'background:#1E7A4C;color:#fff' : cur ? 'background:#B3182A;color:#fff' : 'background:#F2F2F4;color:#6B6B73');
      steps['s' + i + 'Mark'] = done ? '✓' : String(i);
      steps['go' + i] = () => this.setState({ step: i });
    });
    const radio = (on) => 'width:18px;height:18px;border-radius:50%;box-sizing:border-box;border:' + (on ? '6px solid #B3182A' : '2px solid #D0D0D6');
    const box = (on) => 'width:20px;height:20px;border-radius:6px;flex:none;display:flex;align-items:center;justify-content:center;box-sizing:border-box;' + (on ? 'background:#B3182A;border:0' : 'background:#fff;border:2px solid #D0D0D6');
    return Object.assign(steps, {
      step, isS1: step === 1, isS2: step === 2, isS3: step === 3, isS4: step === 4,
      canBack: step > 1, notLast: step < 4,
      next: () => this.setState({ step: Math.min(4, step + 1) }), back: () => this.setState({ step: Math.max(1, step - 1) }),
      isAI, isEnt: !isAI, isOther: st.biz === 6,
      pick_ai: () => this.setState({ type: 'ai' }), pick_ent: () => this.setState({ type: 'ent' }),
      card_ai: tile(isAI) + ';gap:10px;padding:20px', card_ent: tile(!isAI) + ';gap:10px;padding:20px',
      radio_ai: radio(isAI), radio_ent: radio(!isAI),
      archs: archNames.map((label, i) => ({ label, style: chip(i === st.arch), pick: () => this.setState({ arch: i }) })),
      bizs: bizList.map(([label, desc], i) => ({ label, desc, style: tile(i === st.biz) + ';padding:12px;gap:4px', pick: () => this.setState({ biz: i }) })),
      tones: toneList.map((label, i) => ({ label, pick: () => this.setState({ tone: i }), style: 'flex:1;border:0;border-radius:8px;cursor:pointer;font:' + (i === st.tone ? '600' : '500') + ' 13px Inter,sans-serif;background:' + (i === st.tone ? '#fff' : 'transparent') + ';color:' + (i === st.tone ? '#141414' : '#55555C') + ';box-shadow:' + (i === st.tone ? '0 1px 2px rgba(0,0,0,.08)' : 'none') })),
      safeties: safeList.map(([label, desc, rec], i) => ({ label, desc, style: tile(i === st.safety), tagStyle: rec ? 'font-size:11px;font-weight:600;color:#1E7A4C;background:#E7F5EE;padding:2px 8px;border-radius:999px' : 'display:none', pick: () => this.setState({ safety: i }) })),
      typeLabel: isAI ? 'AI Avatar' : 'Enterprise Chatbot',
      detailKey: isAI ? 'Personality' : 'Business',
      detailVal: isAI ? archNames[st.arch] + ' archetype · personality description' : bizList[st.biz][0] + ' · ' + toneList[st.tone] + ' tone',
      safetyLabel: safeList[st.safety][0],
      afterNote: isAI ? 'After you submit, the Overview shows a short checklist to finish setup: answer the 15-question personality questionnaire, verify your identity (MyDigital ID or Onfido), and optionally add a voice sample and documents.' : 'After you submit, add workflow tools and staff handover from the avatar’s settings, and upload documents to the knowledge base.',
      c_like: String(st.like), c_post: String(st.post), c_terms: String(st.terms),
      t_like: () => this.setState({ like: !st.like }), t_post: () => this.setState({ post: !st.post }), t_terms: () => this.setState({ terms: !st.terms }),
      box_like: box(st.like), box_post: box(st.post), box_terms: box(st.terms)
    });
  }
}
