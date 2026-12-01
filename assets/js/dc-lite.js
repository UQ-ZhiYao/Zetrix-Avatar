/*
 * dc-lite.js — a tiny template runtime for the Zetrix Avatar UI prototype.
 *
 * Each page keeps its markup in <template id="view"> and defines
 *   class Component extends DCLogic { renderVals() { return {...}; } }
 * The runtime renders the template with the values from renderVals() and
 * re-renders whenever the component calls this.setState().
 *
 * Template syntax
 *   {{ path }}                      dotted lookup into renderVals() (no expressions)
 *   attr="{{ path }}"               raw value (functions for on* handlers)
 *   attr="a {{ path }} b"           interpolated string
 *   <sc-if value="{{ cond }}">      render children when cond is truthy
 *   <sc-for list="{{ items }}" as="item">  repeat children; {{ $index }} in scope
 *   onClick / onSubmit / onInput …  event handlers (any on* attribute)
 *
 * Form fields: bind value="{{ x }}" together with onInput="{{ setX }}". The
 * runtime sets the live .value property (inputs, textareas and selects) and
 * keeps focus and the caret in the field you are typing in, as long as the
 * field has an id. componentDidUpdate() runs after every re-render.
 */
class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(patch) { Object.assign(this.state, patch); if (this.__render) this.__render(); }
  forceUpdate() { if (this.__render) this.__render(); }
}

(function () {
  const WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  const ANY = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  }
  const interp = (str, scope) => str.replace(ANY, (_, p) => {
    const v = lookup(scope, p);
    return v == null ? '' : String(v);
  });

  function renderChildren(nodes, scope, out) {
    for (const n of nodes) renderNode(n, scope, out);
  }

  function renderNode(n, scope, out) {
    if (n.nodeType === Node.TEXT_NODE) {
      out.appendChild(document.createTextNode(interp(n.nodeValue, scope)));
      return;
    }
    if (n.nodeType !== Node.ELEMENT_NODE) return;
    const tag = n.localName;

    if (tag === 'sc-if') {
      const m = (n.getAttribute('value') || '').match(WHOLE);
      if (m && lookup(scope, m[1])) renderChildren(n.childNodes, scope, out);
      return;
    }
    if (tag === 'sc-for') {
      const m = (n.getAttribute('list') || '').match(WHOLE);
      const list = (m && lookup(scope, m[1])) || [];
      const as = n.getAttribute('as') || 'item';
      list.forEach((item, i) => {
        const s = Object.create(scope);
        s[as] = item;
        s.$index = i;
        renderChildren(n.childNodes, s, out);
      });
      return;
    }

    const el = document.createElementNS(n.namespaceURI, tag);
    let liveValue;
    for (const { name, value } of Array.from(n.attributes)) {
      if (name.startsWith('hint-')) continue;
      const whole = value.match(WHOLE);
      if (name.startsWith('on') && whole) {
        const fn = lookup(scope, whole[1]);
        if (typeof fn === 'function') el.addEventListener(name.slice(2), fn);
        continue;
      }
      if (name === 'value' && (tag === 'input' || tag === 'textarea' || tag === 'select')) {
        liveValue = whole ? lookup(scope, whole[1]) : interp(value, scope);
        continue;
      }
      if (whole) {
        const v = lookup(scope, whole[1]);
        if (v == null) continue;
        el.setAttribute(name, String(v));
      } else {
        el.setAttribute(name, interp(value, scope));
      }
    }
    renderChildren(n.childNodes, scope, el);
    if (liveValue != null) el.value = String(liveValue);
    out.appendChild(el);
  }

  function mount() {
    const tpl = document.getElementById('view');
    const host = document.getElementById('app');
    if (!tpl || !host) return;
    const Ctor = (typeof Component !== 'undefined') ? Component : class extends DCLogic { renderVals() { return {}; } };
    const inst = new Ctor({});
    let mounted = false;
    inst.__render = () => {
      // remember the focused field so typing isn't interrupted by a re-render
      const a = document.activeElement;
      const keep = a && a.id && host.contains(a) ? { id: a.id, start: a.selectionStart, end: a.selectionEnd } : null;
      const frag = document.createDocumentFragment();
      renderChildren(tpl.content.childNodes, inst.renderVals() || {}, frag);
      host.replaceChildren(frag);
      if (keep) {
        const el = document.getElementById(keep.id);
        if (el) {
          el.focus();
          try { if (keep.start != null) el.setSelectionRange(keep.start, keep.end); } catch (e) { /* not a text field */ }
        }
      }
      if (mounted && typeof inst.componentDidUpdate === 'function') inst.componentDidUpdate();
    };
    inst.__render();
    mounted = true;
    if (typeof inst.componentDidMount === 'function') inst.componentDidMount();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
