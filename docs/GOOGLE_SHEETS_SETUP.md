# Google Sheets & Apps Script Setup Guide

Follow these steps to connect **PROJECT EXPO 2027** to a private Google Sheet database using Google Apps Script.

## Step 1: Use the Existing Google Sheet
Use the existing **ARIFA COLLEGE PROJECT EXPO 2027** spreadsheet. Do not create another spreadsheet or delete/recreate any tabs. Keep the spreadsheet **Private**.

## Step 2: Paste the Apps Script Backend
1. In your Google Sheet, click **Extensions → Apps Script**.
2. Delete any default `myFunction()` code in `Code.gs`.
3. Open [`backend/google-apps-script/Code.gs`](../backend/google-apps-script/Code.gs) from this repository, copy its full contents, and paste it into `Code.gs`.
4. Click **Save** (`Ctrl + S`).

## Step 3: Verify the Existing Tabs
1. In the Apps Script function dropdown, select **`verifyDatabaseBinding`** and click **Run**.
2. Check the execution log for the spreadsheet ID/name and required tab names. Confirm it reports **`TEAM_REGISTRATIONS`**, **`STUDENT_DATABASE`**, and **`EVENT_DASHBOARD`**.
3. Do **not** run `initializeDatabase` against the existing spreadsheet; registration handlers fail clearly if a required tab is missing rather than creating a replacement.

Expected headers:
- **`TEAM_REGISTRATIONS`**: `Registration ID`, `Submission Date`, `Team Name`, `Project Title`, `Category`, `Project Description`, `Team Leader`, `Member Count`, `School Name`, `District`, `Teacher Name`, `Teacher Phone`, `Registration Status`, `Project Requirements`
- **`STUDENT_DATABASE`**: `Registration ID`, `Student Name`, `Class`, `School Name`, `Phone`, `Email`
- **`EVENT_DASHBOARD`**: `Event Name`, `Event Date`, `College Name`, `Venue`, `Registration Deadline`, `Contact Number`, `Prize Details`

Registration tokens are issued globally and sequentially as `001`, `002`, `003`, and stored with the registration ID (`AIT-EXPO27-T001`, etc.) in the existing `Registration ID` column. The Apps Script serializes registration writes and finds the next number from valid IDs in `TEAM_REGISTRATIONS`, not sheet row numbers, mobile numbers, or student records. If no valid registration IDs exist after test-data cleanup, numbering starts at `001`; keep genuine registration rows intact so issued token numbers are not reused. The `Project Requirements` column is used to store student-entered equipment or accessibility needs; no other extra columns or sheets are required.

## Step 4: Configure Admin Credentials Securely (No Hardcoded Passwords)
See [`ADMIN_SETUP.md`](./ADMIN_SETUP.md) to set your hashed Admin password in Apps Script **Script Properties** before deploying.

## Step 5: Deploy as a Web App
For an existing Apps Script project and Web App URL, **do not create a new deployment**. In Apps Script, open **Deploy → Manage deployments**, edit the existing Web App deployment, select **Version: New version**, and click **Deploy**. This keeps the current `/exec` URL.

For a first-time deployment only:
1. In Apps Script, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Fill in:
   - **Description**: `Project Expo 2027 API v1`
   - **Execute as**: **Me** (your organizer Google account)
   - **Who has access**: **Anyone** *(required so school students can submit registrations without logging into Google, while your spreadsheet remains 100% private and Admin endpoints stay token-protected)*
4. Click **Deploy** and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Step 6: Connect Frontend Environment Variable
Set the existing Web App URL in `.env` (for local development) and in Vercel **Environment Variables**:

```env
VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbyZNjCOpAJh13lg1kLSEG0UOth7ph5fyZJTLIrZy-fChwr-JtACEBXvV0aUGpwn5HvB/exec
```

> **Important:** After changing the Vercel environment variable, redeploy the website so the new value is compiled into the frontend bundle. Do not run `initializeDatabase` against a spreadsheet that already contains registrations.
