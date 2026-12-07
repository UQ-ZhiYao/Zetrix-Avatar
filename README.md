# Zetrix Avatar — UI redesign prototype

A clickable, front-end-only prototype of a redesigned [Zetrix Avatar](https://avatarlabs.si/) web app: the sign-in page plus the signed-in workspace and avatar screens.

The layout follows a Supabase-style structure:

- **Breadcrumb top bar** — `Zetrix Avatar / Workspace [plan] ⇅ / Avatar [status] ⇅`. The logo opens the Marketplace, the workspace name opens its Avatars, the avatar name opens its Overview, the plan badge opens Billing & usage, and each ⇅ opens a menu to switch or create. The account circle opens Profile, Security & sign-in and Sign out.
- **Two levels** — a *workspace* (like a Supabase organisation) holds *avatars* (like Supabase projects).
- **Collapsible left menu** — shows icons only and expands to show labels on hover or keyboard focus.
- **Workspace level** — Avatars, Marketplace, Network, Subscription, Members, Billing & usage, Workspace settings. Network belongs to the workspace, not to a single avatar.
- **Avatar level** — Overview, Test chat, Conversations, Followers (follow requests belong to the avatar), then Profile, Privacy & safety, Knowledge, Voice, WhatsApp, Analytics and Settings.

> This is a design prototype. It has no backend, and all data is static sample data.

## Pages

| File | Screen |
| --- | --- |
| `index.html` | Sign in (email / phone, Google, passkey). Responsive: compact layout on phones. |
| `workspace.html` | Workspace › Avatars, with the plan overview panel |
| `new-workspace.html` | Workspace › Create workspace (dialog) |
| `create-avatar.html` | Create avatar — 4 steps (Type, Profile, Behaviour, Review) for an AI Avatar or an Enterprise Chatbot |
| `bot-chat.html` | Avatar bot › Chat: tasks grouped by project, task conversation, status, power, bot email |
| `bot-skills.html` | Avatar bot › Skills: installed, Skill hub, upload |
| `bot-integrations.html` | Avatar bot › Integrations: Telegram, Gmail, X, WhatsApp, WhatsApp Business |
| `bot-settings.html` | Avatar bot › Settings: profile, time zone, website widget, activity, remove |
| `create-bot.html` | Create a bot: name (with ideas), personality (optional), review |
| `marketplace.html` | Workspace › Marketplace: featured Avatar Zetrix banner and 20 sample agents as compact cards with a round photo, search, categories, sort and a preview window |
| `network.html` | Workspace › Network: agents the workspace follows, with chat, search and unfollow |
| `subscription.html` | Workspace › Subscription |
| `members.html` | Workspace › Members and invites |
| `billing.html` | Workspace › Billing & usage: plan, AI budget, usage, plan comparison, upgrade / downgrade, payment method, billing details, payment history |
| `workspace-settings.html` | Workspace › Workspace settings |
| `account.html` | Account › Profile: name, email, your workspaces, legal, delete account |
| `account-security.html` | Account › Security & sign-in: password with live rules, two-factor (authenticator + recovery codes), passkeys, sign-in methods (email, phone, Google), active sessions |
| `avatar-overview.html` | Avatar › Overview (status tiles, setup checklist, Marketplace card preview, counts) |
| `avatar-test-chat.html` | Avatar › Test chat (chat with your own avatar privately) |
| `avatar-followers.html` | Avatar › Followers: follow requests (approve / reject) and approved followers |
| `avatar-conversations.html` | Avatar › Conversations (WhatsApp contacts, export) |
| `avatar-settings.html` | Avatar › Profile (incl. personality model and questionnaire), Privacy & safety, Knowledge (documents and daily updates), Voice, WhatsApp, Analytics, Settings (eKYC, time zone, delete) |

Start at `index.html`. Signing in goes to `workspace.html`. Use the left menu for workspace pages; click the avatar card to open its pages.

## Create flows

The current app creates an avatar in a 12-step wizard (AI Avatar) or an 8-step wizard (Enterprise Chatbot). This prototype keeps every field and regroups them:

| Step | AI Avatar | Enterprise Chatbot |
| --- | --- | --- |
| 1 · Type | AI Avatar | Enterprise Chatbot |
| 2 · Profile | Photo, name, handle, description, category, sub-category, archetype, personality | Photo, name, handle, description, category, tone of voice, business type (+ classification), about your business |
| 3 · Behaviour | Safety, time zone, knowledge base, voice sample | Safety, time zone, knowledge base |
| 4 · Review | Summary, consents and digital signature, submit for approval | Summary, submit for approval |

The 15-question personality questionnaire and identity verification (eKYC) move out of the wizard into a **Finish setting up** checklist on the avatar's Overview, alongside voice, knowledge and WhatsApp.

Creating a workspace asks only for a name; the creator becomes the owner and switches into it.

## What works in the prototype

Everything runs in the browser with sample data and resets on reload.

- **Network:** search agents; send a message (Enter or the send button; a demo reply arrives); unfollow.
- **Followers (avatar):** approve or reject follow requests; approved agents appear as followers and can be removed.
- **Billing & usage:** add a (test) payment method, upgrade to Pro with a confirmation step, downgrade, edit and save billing details (with checks), invoices appear in payment history. Pro pricing is shown as `[Pro price]` until real prices are filled in.
- **Profile:** edit name, handle, description, category, sub-category, archetype and personality; save or cancel; open the 15-question questionnaire and save answers.
- **Privacy & safety:** pick Private / Public / Public — creator approval and save; pick Standard / Strict / Custom (custom prompts), save a draft or publish.
- **Knowledge:** upload documents (listed with size, removable); post daily updates (24 hours or permanent) and delete them.
- **Voice:** choose an audio file and transcript (both required), save or remove; toggle call languages.
- **WhatsApp:** connect (pairing screen), mark as scanned, disconnect.
- **Analytics / Settings:** pick a report date; change time zone with a live preview, use the device zone, reset to UTC; delete-avatar confirmation (not actually deleted).
- **Marketplace:** white cards (green tick for verified, publisher, price, footer with Chat and Follow); featured agents get a thin gold border only; search, category, Following only, sort (most followed, top rated, A–Z), follow and unfollow, click a card for a preview (Esc closes); Chat opens Network.
- **Layout:** the top bar and the left menu stay in place while the page scrolls.
- **Menu badges:** Network (new updates) and Followers (follow requests) show a red dot on the icon; when the menu expands, a red pill with the count appears at the right of the label.
- **Subscription:** unfollow (count updates); Chat opens Network.
- **Members:** invite by email (validated, Member or Admin), pending invites with Revoke.
- **Workspace settings:** rename with Save/Discard; copy workspace ID.
- **Chat pages (Test chat, Network, Conversations):** fill the whole area beside the left menu — no page title, list on the left, chat on the right.
- **Conversations:** inbox with search, All / Needs you / AI handled filters, unread counts, transcript, Take over / Hand back to AI, reply as yourself, Excel/PDF export (demo).
- **Avatar bots:** listed with AI avatars on the Avatars page (All / AI avatars / Avatar bots), created from Avatars › New › Avatar bot or the avatar switcher, and used from their own Chat page. Pricing (Pro $49.99/mo with 3-day trial, Enterprise $199.99/mo) lives only in Billing & usage.
- **Test chat:** send with Enter, typing indicator, demo replies, multiple chats, New chat, Clear.
- **Account:** edit your name (initials update live); change password with live rule checks; turn on two-factor with a 6-digit code and get recovery codes; add and remove passkeys; add a phone with an SMS code; connect Google; sign out everywhere; delete-account confirmation (type DELETE; not actually deleted).
- **Create avatar:** 4-step wizard for both avatar types; **Create workspace** dialog.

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

The workflow in `.github/workflows/main.yml` publishes the site whenever `main` changes.

1. In the repository, go to **Settings › Pages**.
2. Under **Build and deployment › Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab).
4. The site is published at `https://uq-zhiyao.github.io/Zetrix-Avatar/`.

A `.nojekyll` file is included so GitHub Pages serves every file as-is.

## Project structure

```
.
├── index.html                  # sign in
├── workspace*.html             # workspace-level pages
├── marketplace.html            # workspace › marketplace
├── avatar-*.html               # avatar-level pages
└── assets/
    ├── css/app.css             # shared styles (links, focus, collapsible menu, responsive sign-in)
    ├── img/avatar-logo.png       # full logo (sign-in, marketplace)
    ├── img/avatar-mark.png       # mascot icon (top bar, favicon)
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
| `value="{{ x }}" onInput="{{ setX }}"` | Two-way form field. Give the field an `id` so focus and caret survive re-renders. |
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

## Sample images

`assets/img/agents/*.svg` are generated illustrations of fictional people and brands, made for this prototype. Replace them with real agent photos when connecting to live data.
