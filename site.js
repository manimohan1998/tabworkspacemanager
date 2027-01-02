// Fills in the values from config.js and runs the workspace demo on the home page.
{
  const site = window.SITE || {};
  const all = (q, fn) => document.querySelectorAll(q).forEach(fn);
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const web = url => /^https:\/\//.test(url || '');

  // Install buttons
  if (web(site.store)) all('[data-install]', a => { a.href = site.store; a.textContent = 'Add to Chrome'; a.classList.remove('soon'); });

  // Contact
  all('[data-contact]', e => {
    if (site.email) e.replaceChildren(el('a', { href: `mailto:${site.email}`, textContent: site.email }));
    else if (web(site.store)) e.replaceChildren('the Support tab on ', el('a', { href: site.store, textContent: "the extension's Chrome Web Store page" }));
  });
  if (site.seller) all('[data-seller]', e => { e.textContent = site.seller; });
  if (web(site.portal)) all('[data-portal]', e => e.replaceChildren(el('a', { href: site.portal, textContent: 'customer portal' })));

  // Prices. They are shown as soon as they are filled in; the Buy button follows when the payment link is there.
  const offers = (site.offers || []).filter(o => o.price), selling = offers.some(o => web(o.link));
  const money = (amount, per, where) => (amount ? [el('p', { className: 'price', textContent: amount }), el('p', { className: 'per', textContent: [per, where].filter(Boolean).join(' ') })] : []);
  if (offers.length) {
    all('[data-offers]', box => box.replaceChildren(...offers.map(o => el('div', { className: 'offer' },
      el('h3', { textContent: o.name }), ...money(o.price, o.per, o.usd && 'in India'), ...money(o.usd, o.per, 'in other countries'),
      web(o.link) ? el('a', { className: 'btn', href: o.link, textContent: `Buy ${o.name}` }) : el('p', { className: 'per', textContent: 'Available soon' })))));
    if (!selling) all('.note[data-selling=no]', e => { e.textContent = 'These are the prices of Pro. You can buy it here soon. Until then every feature is free.'; });
  }
  if (selling) {
    all('[data-selling=no]', e => { e.hidden = true; });
    all('[data-selling=yes]', e => { e.hidden = false; });
  }

  // Demo: selecting a workspace swaps the tabs in the window
  const demo = document.querySelector('.demo');
  if (demo) {
    const SPACES = {
      Development: [['C', '#3b6cf0', 'Pull requests', 'code.example.com'], ['C', '#3b6cf0', 'Release checklist', 'code.example.com'], ['B', '#f0703a', 'Homepage design', 'board.example.com'], ['D', '#2c9a5e', 'API reference', 'docs.example.com']],
      Business: [['M', '#d0433b', 'Inbox', 'mail.example.com'], ['7', '#7450d8', 'This week', 'calendar.example.com'], ['S', '#1d8a4c', 'Budget', 'sheets.example.com'], ['M', '#d0433b', 'Invoice for December', 'mail.example.com']],
      Learning: [['L', '#11899c', 'Statistics, lesson 4', 'learn.example.com'], ['D', '#2c9a5e', 'Lecture notes', 'docs.example.com'], ['L', '#11899c', 'Practice questions', 'learn.example.com'], ['D', '#2c9a5e', 'Reading list', 'docs.example.com']],
      Personal: [['R', '#d63f8c', 'Dinner recipes', 'recipes.example.com'], ['T', '#b8641b', 'Train times', 'travel.example.com']]
    };
    const list = demo.querySelector('.tabs'), title = demo.querySelector('.now');
    all('.orb', b => b.addEventListener('click', () => {
      all('.orb', o => o.setAttribute('aria-pressed', o === b));
      const name = b.dataset.name;
      demo.dataset.ws = name;
      title.textContent = name;
      list.replaceChildren(...SPACES[name].map(([letter, colour, text, host]) => {
        const i = el('i', { textContent: letter });
        i.style.background = colour;
        return el('li', {}, i, el('b', { textContent: text }), el('span', { textContent: host }));
      }));
    }));
  }
}
