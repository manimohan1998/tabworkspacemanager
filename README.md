# Website of Tab Workspace Manager

Plain HTML, CSS and JavaScript. There is nothing to build. Open `index.html` to see it.

## Before it goes online

1. Fill in `config.js`: Chrome Web Store address, contact email, seller name, prices and payment links. Until then the pages say "coming soon".
2. Read `terms.html` and `refunds.html`. They are drafts, not legal advice. The 14 days for refunds in `refunds.html` are a suggestion: change them if you want another rule.
3. When you know the address of the website, replace `images/share.png` in the `og:image` line of each page with the full address (`https://.../images/share.png`). Link previews in WhatsApp and elsewhere need it.

## Put it online

Upload the contents of this folder to any host for static websites, for example Netlify, Cloudflare Pages or GitHub Pages. Afterwards use the address of `privacy.html` as the privacy policy URL in the Chrome Web Store.

`404.html` uses relative links, so put the website at the root of its address.

## Keep in step with the extension

| Here | Comes from |
| --- | --- |
| `config.js` (offers, portal) | `lib/plan.js` |
| `privacy.html` | `store/privacy-policy.html`, plus the section "This website" |
| `guide.html` | `guide.html`, plus the link "Website" at the top |
| `index.html`, `pricing.html` (what is free, what is Pro) | `lib/plan.js`, `planpage.js` |
| `images/` | `store/images/`, `icons/`, `scenes/stars.svg` |

Icons: [Phosphor](https://phosphoricons.com), MIT licence (`images/PHOSPHOR-LICENSE.txt`).
