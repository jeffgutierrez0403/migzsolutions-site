MIGZ NETWORK AND DATA SOLUTIONS — SEPARATE PAGES VERSION

Files included:
- index.html (Home)
- plans.html
- coverage.html
- apply.html
- support.html
- faq.html
- contact.html
- styles.css
- app.js
- assets/logo.png
- assets/circuit-lines.svg

What changed in this version:
- Separate pages instead of one long page
- Bigger company logo in the header
- Customer-service contact name removed from the site
- Payment section removed
- All 13 Baler barangays included
- English / Taglish language toggle
- Blue telecom-style professional redesign

Optional Google Sheets lead capture:
1) Create a Google Sheet
2) Open Extensions -> Apps Script
3) Paste this code into Code.gs
4) Deploy as Web App (Anyone)
5) Copy the Web App URL
6) Paste it into app.js:
   const SHEETS_WEBAPP_URL = "YOUR_URL_HERE";

Apps Script code:
function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Leads") || ss.insertSheet("Leads");

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "timestamp","type","name","mobile","barangay","plan","address","notes",
        "street_landmark","lang","raw_json"
      ]);
    }

    var payload = JSON.parse(e.postData.contents || "{}");
    sheet.appendRow([
      payload.timestamp || new Date().toISOString(),
      payload.type || "",
      payload.name || "",
      payload.mobile || "",
      payload.barangay || "",
      payload.plan || "",
      payload.address || "",
      payload.notes || "",
      payload.street_landmark || "",
      payload.lang || "",
      JSON.stringify(payload)
    ]);

    return ContentService.createTextOutput("OK");
  } catch (err) {
    return ContentService.createTextOutput("ERROR: " + err);
  }
}


Additional updates in this version:
- Larger company logo and tighter header spacing
- Smaller, lighter typography across pages
- Home page upgraded with premium photo-led hero design
- Plan 800 tagged as Recommended
- Plan 1000 tagged as Best
- Submit Application now shows a success confirmation with reference number
- Production-ready files added: robots.txt, 404.html, HOSTING-READY.txt


UPDATED IN THIS VERSION
- Replaced people photos with custom smart-home / internet illustrations
- No person images are used in the active website backgrounds


Mobile-friendly update:
- Optimized for phone screens
- Hamburger menu improved for smaller screens
- 1-column layouts and larger tap targets on mobile
- No horizontal scrolling
