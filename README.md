# Bharath Boys Hostel - Website

A modern, responsive single-page website for Bharath Boys Hostel with Google Translate integration and contact form submissions to Google Sheets.

## 📁 Project Structure

```
bharath-hostel-website/
├── index.html          # Main HTML file
├── style.css           # All styles (responsive, mobile-first)
├── script.js           # JavaScript for interactions
├── vercel.json         # Vercel deployment config
├── images/             # All website images
└── README.md           # This file
```

## 🚀 How to Run Locally

### Option 1: Using Python (Simplest)
1. Open terminal/command prompt
2. Navigate to the website folder:
   ```bash
   cd G:/WorkSpace/breezeAi/hostel/bharath-hostel-website
   ```
3. Run Python server:
   ```bash
   python -m http.server 8000
   ```
   or (for Python 2):
   ```bash
   python -m SimpleHTTPServer 8000
   ```
4. Open your browser and visit: `http://localhost:8000`

### Option 2: Using Node.js
1. Install http-server globally:
   ```bash
   npm install -g http-server
   ```
2. Navigate to the website folder and run:
   ```bash
   cd G:/WorkSpace/breezeAi/hostel/bharath-hostel-website
   http-server
   ```
3. Open your browser and visit: `http://localhost:8080`

### Option 3: Using VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🌐 Deploying to Vercel

### Using Vercel CLI (Recommended)
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Navigate to the website folder:
   ```bash
   cd G:/WorkSpace/breezeAi/hostel/bharath-hostel-website
   ```
3. Login to Vercel:
   ```bash
   vercel login
   ```
4. Deploy:
   ```bash
   vercel
   ```
5. Follow the prompts to complete deployment

### Using Vercel Dashboard
1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New" → "Project"
3. Connect your Git repository or upload files
4. Vercel will automatically detect the static site settings

## 🔗 Setting Up Google Sheets Integration

The contact form sends data to Google Sheets via Google Apps Script. Here's how to set it up:

### Step 1: Create Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new sheet
2. Name the first row with these headers (in order):
   ```
   Timestamp | First Name | Last Name | Mobile | Bed For | Message | User Agent | Page URL
   ```

### Step 2: Create Apps Script
1. In the Google Sheet, go to **Extensions** → **Apps Script**
2. Delete any existing code and paste the content from `google-apps-script.gs` (see below)
3. Save the script (Ctrl+S or ⌘+S)

### Step 3: Deploy as Web App
1. Click **Deploy** → **New deployment**
2. Click the gear icon → **Web app**
3. Configure:
   - Description: "Contact Form"
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. Copy the **Web App URL** (starts with `https://script.google.com/...`)

### Step 4: Connect to Website
1. Open `script.js` in your website folder
2. Find this line (around line 23):
   ```javascript
   const GOOGLE_SHEETS_WEBHOOK_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace with your Web App URL:
   ```javascript
   const GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/.../exec';
   ```
4. Save the file and re-deploy your website

## 🌍 Google Translate

The website includes Google Translate widget in the top-right corner. Supported languages include:
- English, Hindi, Telugu, Tamil, Malayalam, Kannada, Gujarati, Bengali, Punjabi, Urdu, Odia, Marathi
- French, Spanish, Arabic

Users can select their preferred language and the entire page will be translated automatically.

## 📱 Features

### Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Smooth scrolling navigation
- Mobile hamburger menu

### Sections
1. **Hero** - Eye-catching intro with call-to-action buttons
2. **About** - Why choose Bharath Boys Hostel
3. **Facilities** - Grid of all amenities
4. **Gallery** - Image gallery with lightbox
5. **Location** - Google Maps integration + nearby places
6. **Contact** - Form with card-based contact info

### Contact Form Fields
- First Name (required)
- Last Name (required)
- Mobile Number (required)
- Bed For - Male/Female (required)
- Message (optional)

### Security Features
- Honeypot field to block spam bots
- Time-on-page validation
- Input sanitization

## 📞 Contact Information (from website)

- **Phone**: +91 91776 33071
- **WhatsApp**: +91 99596 67629
- **Email**: ibp.bharathhostel@gmail.com
- **Address**: MBR Nagar, Near Bus Stop, Ibrahim Patnam, RR District

## 🎨 Customization

### Colors
Edit the CSS variables in `style.css` (lines 13-35) to change:
- Primary color (default: blue `#2563eb`)
- Secondary color (default: dark slate `#0f172a`)
- Accent color (default: amber `#f59e0b`)

### Images
Replace images in the `images/` folder:
- Logo: `Bharath Hostel Logo_Final.png`
- Gallery: `hostel01.jpeg` through `hostel07.jpeg`
- Building: `Hostel Building.jpeg`, `Hostel Hall.jpeg`

### Content
Edit `index.html` to change:
- Text content in any section
- Contact information
- Nearby places list
- Facilities

## 🐛 Troubleshooting

### Form not submitting?
1. Check browser console for errors (F12 → Console tab)
2. Verify Google Sheets Web App URL is correctly set
3. Ensure Google Apps Script is deployed with "Anyone" access

### Images not loading?
1. Check image files exist in `images/` folder
2. Verify file names match exactly (case-sensitive)
3. Check file permissions

### Translate not working?
1. Ensure you have internet connection
2. Check if any browser extensions are blocking it
3. Try clearing browser cache

## 📄 Google Apps Script Code

For the Google Sheets integration, create a file named `google-apps-script.gs` and paste this code:

```javascript
// Google Apps Script for Bharath Boys Hostel Contact Form
// Deploy this as a Web App with "Who has access: Anyone"

function doPost(e) {
  try {
    // Parse the request body
    var data = JSON.parse(e.postData.contents);

    // Get the active sheet
    var sheet = SpreadsheetApp.getActiveSpread().getActiveSheet();

    // Append the data as a new row
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.firstName || '',
      data.lastName || '',
      "'" + (data.mobile || ''), // Prefix with ' to treat as text
      data.bedFor || '',
      data.message || '',
      data.userAgent || '',
      data.pageUrl || ''
    ]);

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        result: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 📝 License

This website was built for Bharath Boys Hostel. All rights reserved.

## 🙏 Credits

- Built with HTML, CSS, and vanilla JavaScript
- Google Translate for multi-language support
- Google Maps for location integration
- Vercel for hosting

---

**Need help?** Contact the developer or check the code comments in each file for detailed explanations.
