// The only file to fill in before the website goes online. Empty values are handled: the pages then say "coming soon".
window.SITE = {
  // Address of the extension in the Chrome Web Store: https://chromewebstore.google.com/detail/...
  store: '',

  // Public contact address, shown on the support, terms and refund pages. Everyone can see it.
  email: 'manimohan8991@gmail.com',

  // Your name or business name, shown in the terms as the seller.
  seller: 'Manimohan',

  // Keep these the same as OFFERS in lib/plan.js of the extension.
  // `price` is for India, `usd` for all other countries. Both must match the product in the Dodo Payments dashboard.
  // Example: { name: 'Monthly', price: '₹649', usd: '$7', per: 'per month', link: 'https://checkout.dodopayments.com/buy/pdt_...' }
  offers: [
    { name: 'Monthly', price: '₹649', usd: '$7', per: 'per month', link: '' },
    { name: 'Yearly', price: '₹5,199', usd: '$56', per: 'per year', link: '' }
  ],

  // Where subscribers manage or cancel: https://customer.dodopayments.com/login/<business id>
  portal: ''
};
