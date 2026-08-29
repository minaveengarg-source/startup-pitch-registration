/**
 * ============================================================================
 * BONUS: Google Sheets backend for the Startup Pitch Competition form.
 *
 * This receives POST requests from script.js (sendToGoogleSheets) and
 * appends each registration as a new row in a Google Sheet.
 *
 * SETUP STEPS
 * ----------------------------------------------------------------------------
 * 1. Create a new Google Sheet. In row 1, add these headers (in order):
 *      Timestamp | Full Name | Email | Phone | Team Name | Startup Idea
 *
 * 2. In that sheet, open Extensions > Apps Script, delete the placeholder
 *    code, and paste this whole file in.
 *
 * 3. Click Deploy > New deployment.
 *      - Type: "Web app"
 *      - Execute as: "Me"
 *      - Who has access: "Anyone" (needed so the public form can reach it)
 *
 * 4. Copy the resulting Web App URL and paste it into script.js as
 *    GOOGLE_SHEETS_WEBHOOK_URL, then uncomment the sendToGoogleSheets() call.
 *
 * 5. Re-deploy (Deploy > Manage deployments > Edit > New version) any time
 *    you change this file — Apps Script won't pick up edits otherwise.
 * ============================================================================
 */

function doPost(e) {
  try {
    // Parse the JSON body sent from script.js
    const data = JSON.parse(e.postData.contents);

    // Grab the active sheet (the one this script is bound to)
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Append a new row matching the header order set up in Step 1 above
    sheet.appendRow([
      new Date(),
      data.fullName || '',
      data.email || '',
      data.phone || '',
      data.teamName || '',
      data.idea || '',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
