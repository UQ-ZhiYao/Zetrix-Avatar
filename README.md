# Zetrix Avatar — UI redesign prototype

A clickable, front-end-only prototype of a redesigned [Zetrix Avatar](https://avatarlabs.si/) web app: the sign-in page plus the signed-in workspace and avatar screens.

The layout follows a Supabase-style structure:

- **Breadcrumb top bar** — `logo / Workspace [plan] ⇅ / Avatar [status] ⇅`, with search, help and the account menu on the right.
- **Two levels** — a *workspace* (like a Supabase organisation) holds *avatars* (like Supabase projects).
- **Collapsible left menu** — shows icons only and expands to show labels on hover or keyboard focus.

> This is a design prototype. It has no backend, and all data is static sample data.

## Pages

| File | Screen |
| --- | --- |
| `index.html` | Sign in (email / phone, Google, passkey). Responsive: compact layout on phones. |
| `workspace.html` | Workspace › Avatars, with the plan overview panel |
| `workspace-settings.html` | Workspace › Members, Marketplace subscriptions, Billing & usage, Workspace settings |
| `avatar-overview.html` | Avatar › Overview (status tiles, Marketplace card preview, counts) |
| `avatar-test-chat.html` | Avatar › Test chat (chat with your own avatar privately) |
| `avatar-marketplace.html` | Avatar › Marketplace (featured and curated agents) |
| `avatar-network.html` | Avatar › Network (Following / Followers with chat) and Follow requests |
| `avatar-conversations.html` | Avatar › Conversations (WhatsApp contacts, export) |
| `avatar-settings.html` | Avatar › Profile, Privacy, Personality, Safety, Knowledge base, Daily updates, Voice, WhatsApp, Analytics, Avatar settings |

Start at `index.html`. Signing in goes to `workspace.html`. Click the avatar card, then use the left menu and the breadcrumb to move around.

## Run locally

Any static file server works, for example:

```bash
python3 -m http.server 8080
# or
npx serve .
```

Then open <http://localhost:8080>.

Opening the HTML files directly with `file://` also works in most browsers, but a local server is recommended.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository. `index.html` must be at the root of the repository or of the `/docs` folder.
2. In the repository, go to **Settings › Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. The site is published at `https://<user>.github.io/<repo>/` after a minute or two.

A `.nojekyll` file is included so GitHub Pages serves every file as-is.

## Project structure

```
.
├── index.html                  # sign in
├── workspace*.html             # workspace-level pages
├── avatar-*.html               # avatar-level pages
└── assets/
    ├── css/app.css             # shared styles (links, focus, collapsible menu, responsive sign-in)
    ├── img/avatar-logo.png
    └── js/
        ├── dc-lite.js          # tiny template runtime (see below)
        └── pages/*.js          # one Component class per page
```

### How the pages work

Each page keeps its markup in `<template id="view">` and its logic in `assets/js/pages/<page>.js`:

```js
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { tab: 'email' }; }
  renderVals() {
    return { isEmail: this.state.tab === 'email', pickPhone: () => this.setState({ tab: 'phone' }) };
  }
}
```

`assets/js/dc-lite.js` renders the template with the values returned by `renderVals()` and renders again whenever `setState()` is called. The template syntax is small:

| Syntax | Meaning |
| --- | --- |
| `{{ name }}` / `{{ item.name }}` | Dotted lookup into `renderVals()`. No expressions: compute values in `renderVals()`. |
| `attr="{{ value }}"` | Raw value; for `on*` attributes, an event handler function. |
| `<sc-if value="{{ cond }}">…</sc-if>` | Render the children only when `cond` is truthy. |
| `<sc-for list="{{ items }}" as="item">…</sc-for>` | Repeat the children for each item; `{{ $index }}` is available. |

No build step and no dependencies are needed. When this moves into the production app, the markup and the `renderVals()` logic translate directly into React or Vue components.

## Design tokens

| Token | Value |
| --- | --- |
| Primary (Zetrix red) | `#B3182A` (hover `#8C1020`, tint `#FCE9EB`) |
| Text | `#141414`, secondary `#55555C`, muted `#6B6B73` |
| Surfaces | page `#FAFAFA`, cards `#FFFFFF`, borders `#ECECEF` / `#E2E2E6` |
| Success | `#1E7A4C` on `#E7F5EE` |
| Headings | Montserrat 700–800 |
| Body | Inter 400–700 |
| Labels | JetBrains Mono 500, uppercase, 0.1em tracking |

Fonts load from Google Fonts.

## Notes

- **Sample data:** names of follow requesters, the daily update text, contact numbers and the workspace slug are placeholders. The marketplace entries show publicly listed avatars.
- **Branding:** the Avatar logo and Zetrix names belong to Zetrix AI Berhad.
- **Desktop first:** the signed-in pages are designed for desktop widths (1280 px and up). The sign-in page is responsive.
- **License:** none is included yet. Add one (for example `LICENSE`) before making the repository public, if needed.
