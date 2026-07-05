# Bharath Boys Hostel — Website

> A modern, responsive single-page website for Bharath Boys Hostel — a student accommodation in Ibrahimpatnam, RR District, Telangana.

**Live Site:** [https://bharath-hostel.vercel.app](https://bharath-hostel.vercel.app)

---

## 📁 Project Structure

```
bharath.hostel.github/
├── index.html          # Main HTML file (single-page)
├── style.css           # All styles (responsive, mobile-first)
├── script.js           # JavaScript for interactions & form
├── vercel.json         # Vercel deployment config
├── images/             # All website images (.webp format)
└── README.md
```

---

## 🚀 Run Locally

### Option 1 — Python
```bash
cd bharath.hostel.github
python -m http.server 8000
# Open http://localhost:8000
```

### Option 2 — Node.js
```bash
npm install -g http-server
cd bharath.hostel.github
http-server -p 8080
# Open http://localhost:8080
```

### Option 3 — VS Code Live Server
Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

---

## 🌐 Deploy to Vercel

### Via Vercel CLI
```bash
npm install -g vercel
cd bharath.hostel.github
vercel login
vercel
```

### Via GitHub
1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.
3. Import your GitHub repo.
4. Vercel auto-detects static hosting — click **Deploy**.

---

## 🔗 Google Sheets Integration (Contact Form)

The contact form submits to Google Sheets via Google Apps Script.

### Step 1 — Create a Google Sheet
Create a new sheet with headers:
```
Timestamp | First Name | Last Name | Mobile | Bed For | Message | User Agent | Page URL
```

### Step 2 — Create Apps Script
1. In the sheet → **Extensions** → **Apps Script**
2. Paste the code below
3. Save (Ctrl+S)

### Step 3 — Deploy as Web App
1. **Deploy** → **New deployment**
2. Click the gear icon → **Web app**
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy** and copy the **Web App URL**

### Step 4 — Connect to Website
In `script.js`, update:
```javascript
const GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/YOUR_ID/exec';
```
Then re-deploy.

### Apps Script Code
```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.firstName || '',
      data.lastName || '',
      "'" + (data.mobile || ''),
      data.bedFor || '',
      data.message || '',
      data.userAgent || '',
      data.pageUrl || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

---

## 📱 Features

| Feature | Details |
|---|---|
| **Responsive Design** | Mobile-first, works on all screen sizes |
| **Gallery Lightbox** | Click-to-enlarge image viewer with prev/next navigation |
| **Multi-language** | Google Translate widget — English, Hindi, Tamil |
| **Contact Form** | WhatsApp-formatted submissions + Google Sheets integration |
| **Google Maps** | Embedded map with nearby places list |
| **QR Codes** | WhatsApp, Google Maps, and Registration form QR codes |
| **Security** | Honeypot spam protection, input sanitization, time-on-page validation |

### Sections
1. **Hero** — Headline, CTAs, and key stats (11+ facilities, 24/7 security, etc.)
2. **About** — Prime location, safe & secure, vibrant community
3. **Facilities** — 12 amenity cards
4. **Gallery** — 13 images with lightbox
5. **QR Codes** — Quick contact via WhatsApp, Maps, and Registration
6. **Location** — Google Maps embed + nearby places (universities, bus stop, ATM, etc.)
7. **Contact** — Contact cards + form

---

## 🎨 Customization

### Colors
Edit CSS variables in `style.css` (around lines 13–35):
```css
--primary:    #2563eb;   /* Blue — buttons, links */
--secondary:  #0f172a;   /* Dark slate — backgrounds */
--accent:     #f59e0b;   /* Amber — highlights */
```

### Images
All images are in `images/` as `.webp` files:

| File | Usage |
|---|---|
| `Bharath-Hostel-Logo.png` | Header & footer logo |
| `Hostel Building.webp`, `Hostel Hall.webp` | Hero / gallery |
| `hostel01.webp` – `hostel07.webp` | Gallery |
| `Lake_Drone1.webp` – `Lake_Drone5.webp` | Lake view gallery |
| `WhatsApp-QR.webp`, `Google-Maps-QR.webp` | QR section |
| `qr-code_google+Form+register.webp` | Registration QR |

### Contact Info
Edit `index.html` — search for the phone/WhatsApp/email values and update:
- Phone: `+91 91776 33071`
- WhatsApp: `+91 99596 67629`
- Email: `ibp.bharathhostel@gmail.com`

---

## 📞 Contact

- **Phone:** +91 91776 33071
- **WhatsApp:** +91 99596 67629
- **Email:** ibp.bharathhostel@gmail.com
- **Address:** MBR Nagar, Near Bus Stop, Ibrahim Patnam, RR District, Telangana 501506

---

## 🐛 Troubleshooting

**Form not submitting?**
- Open browser DevTools (F12) → Console tab — check for errors
- Verify the Google Apps Script URL is set in `script.js`
- Ensure the script is deployed with **Anyone** access

**Images not loading?**
- Confirm all files exist in `images/` folder
- File names are **case-sensitive** — match exactly (e.g. `.webp`, not `.jpeg`)
- If renaming images, update references in `index.html`

**Translate widget missing?**
- Requires internet connection
- Check that `google-translate` is not blocked by an extension

---

## 📝 License

All rights reserved — Bharath Boys Hostel.
