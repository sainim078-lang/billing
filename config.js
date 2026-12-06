/* =====================================================================
   APP SETTINGS — sirf yahi file badalni hai.
   (Setup guide mein har line ka matlab diya gaya hai.)
   ===================================================================== */
window.APP_CONFIG = {
  // App ka naam (login screen, bills aur Terms par dikhega)
  appName: 'GST Billing',
  tagline: 'GST invoicing, stock and accounts for small businesses',

  // Google Cloud > APIs & Services > Credentials > OAuth 2.0 Client ID
  // Khaali chhodne par app "demo mode" mein chalega (data sirf usi device mein).
  googleClientId: '',

  // Google Apps Script web app URL (license server). Setup guide ka Step 4.
  licenseApi: '',

  // Aapki details (Terms, Privacy aur Renew button ke liye)
  seller: {
    name: 'Mohit',
    state: 'Haryana',
    email: '',        // support email, jaise support@gmail.com
    whatsapp: ''      // 10 digit number, jaise 9876543210
  },

  // Subscription niyam (yahi number Apps Script ki Code.gs mein bhi same rakhein)
  demoDays: 14,       // naye client ka free demo kitne din
  graceDays: 30,      // plan khatam hone ke baad kitne din purana data dekh sakein (read-only)

  // Plans. price khaali hai to app mein "Contact for price" dikhega.
  plans: [
    { id: 'Monthly',   days: 30,  price: '' },
    { id: 'Quarterly', days: 90,  price: '' },
    { id: 'Yearly',    days: 365, price: '' }
  ]
};
