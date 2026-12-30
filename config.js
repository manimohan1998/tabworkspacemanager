// The only file to fill in before the website goes online. Empty values are handled: the pages then say "coming soon".
window.SITE = {
  // Address of the extension in the Chrome Web Store: https://chromewebstore.google.com/detail/...
  store: '',

  // Public contact address, shown on the support, terms and refund pages. Everyone can see it.
  email: '',

  // Your name or business name, shown in the terms as the seller.
  seller: '',

  // Keep these the same as OFFERS in lib/plan.js of the extension.
  // Example: { name: 'Monthly', price: '₹99', per: 'per month', link: 'https://checkout.dodopayments.com/buy/pdt_...' }
  offers: [
    { name: 'Monthly', price: '', per: 'per month', link: '' },
    { name: 'Yearly', price: '', per: 'per year', link: '' },
    { name: 'Lifetime', price: '', per: 'one payment', link: '' }
  ],

  // Where subscribers manage or cancel: https://customer.dodopayments.com/login/<business id>
  portal: ''
};
