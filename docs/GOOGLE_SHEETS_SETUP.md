# Google Sheets & Apps Script Setup Guide

Follow these steps to connect **PROJECT EXPO 2027** to a private Google Sheet database using Google Apps Script.

## Step 1: Create the Google Sheet
1. Sign in to Google Drive with your official organizer Google account.
2. Create a new Google Sheet named: **`PROJECT EXPO 2027 - Database`**.
3. Keep the spreadsheet **Private** (do NOT share it publicly with "Anyone with the link").

## Step 2: Paste the Apps Script Backend
1. In your Google Sheet, click **Extensions → Apps Script**.
2. Delete any default `myFunction()` code in `Code.gs`.
3. Open [`backend/google-apps-script/Code.gs`](../backend/google-apps-script/Code.gs) from this repository, copy its full contents, and paste it into `Code.gs`.
4. Click **Save** (`Ctrl + S`).

## Step 3: Initialize the Three Sheets
1. In the Apps Script toolbar function dropdown, select **`initializeDatabase`**.
2. Click **Run**.
3. Grant permissions when prompted (`Review Permissions` → select your Google account → `Allow`).
4. Return to your Google Sheet and verify that these 3 tabs were created automatically:
   - **`Registrations`** (`Registration ID`, `Submission Date`, `Team Name`, `Project Title`, `Category`, `Project Description`, `Team Leader`, `Member Count`, `School Name`, `District`, `Teacher Name`, `Teacher Phone`, `Registration Status`)
   - **`TeamMembers`** (`Registration ID`, `Student Name`, `Class`, `School Name`, `Phone`, `Email`)
   - **`EventSettings`** (`Event Name`, `Event Date`, `College Name`, `Venue`, `Registration Deadline`, `Contact Number`, `Prize Details`)

Registration tokens are issued sequentially as `001`, `002`, `003`, and stored with the registration ID (`AIT-EXPO27-T001`, etc.) in the existing `Registration ID` column. The Apps Script serializes registration writes and finds the next number from existing IDs, not sheet row numbers. An empty registration sheet starts at `001`; keep real registration rows intact so issued token numbers are not reused. No extra columns or sheets are required.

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
