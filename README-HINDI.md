# RAJINDER FLORIST AND DECORATOR – Website Files

## Is ZIP mein kya hai?
- `index.html` – website homepage
- `styles.css` – design aur mobile layout
- `script.js` – navigation aur WhatsApp enquiry
- `admin/` – Decap CMS admin panel starter
- `content/` – service details
- `uploads/` – aapki photos upload karne ki jagah
- `netlify.toml` – Netlify publish settings

## GitHub par upload kaise karein
1. GitHub mein apna `rajinder-florist-decorator` repository kholein.
2. `Add file` > `Upload files` par click karein.
3. ZIP ko pehle laptop par extract karein.
4. Extract kiye hue folder ke ANDAR ki sab files aur folders select karke GitHub upload area mein drag karein.
5. Neeche `Commit changes` par click karein.

Dhyan: ZIP file ko as-is upload mat karein. Pehle Extract karein, phir uske andar ki files upload karein.

## Netlify par publish
1. https://app.netlify.com/ par GitHub se sign in karein.
2. Add new project / Import an existing project choose karein.
3. GitHub repository `rajinder-florist-decorator` select karein.
4. Publish directory `.` rakhein. Build command khaali chhod dein.
5. Deploy karein.

## Zaroori: WhatsApp number add karein
`script.js` kholein aur yeh line dhoondein:
`const BUSINESS_WHATSAPP = "917206751810";`
Ismein apna WhatsApp number country code 91 ke saath likhein, bina + ya spaces ke.
Example format: `919876543210`

## Admin Panel
Website deploy hone ke baad `/admin/` kholne par Decap CMS login screen milegi. Is package ka admin config Git Gateway ke liye hai. Admin login/save chalane ke liye Netlify par Identity aur Git Gateway (agar account mein available hon) enable/configure karna hoga. Agar Netlify aapke account mein Git Gateway/Identity option na de, to admin authentication ko GitHub OAuth se configure karna padega. Admin panel ko tab tak production-ready na samjhein jab tak login karke ek test entry save na ho jaye.

## Abhi update karne wali details
- Business WhatsApp number
- Apni asli decoration photos (sample photos ko replace karein)
- Contact phone number (jab final ho)
- Optional: business opening hours

## Privacy
Website par bank account number ya private financial details kabhi publish na karein.


## Confirmed business contact details
- Phone / WhatsApp: +91 72067 51810
- Email: satpalsingh562345@gmail.com
