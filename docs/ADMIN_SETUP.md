# Organizer Admin Dashboard Setup Guide

To protect student privacy and prevent unauthorized access, **no administrator password is stored or hardcoded in the frontend React application**. Authentication happens exclusively on the Google Apps Script server using salted SHA-256 hashes and HMAC-SHA256 session tokens.

## Option A: One-Time Setup via Apps Script Function (Recommended)
1. Open your Google Sheet → **Extensions → Apps Script**.
2. In the editor, temporarily add a helper call at the bottom of `Code.gs` (or run from a temporary scratch function):
   ```javascript
   function initMyAdminOnce() {
     setupAdminCredentials('expo_admin', 'REPLACE_WITH_STRONG_PASSWORD_MIN_10_CHARS');
   }
   ```
3. Select `initMyAdminOnce` in the function dropdown and click **Run**.
4. **Immediately delete `initMyAdminOnce()`** from `Code.gs` and click **Save** so no plaintext password remains in your script!
5. Open **Project Settings (gear icon) → Script Properties** and confirm these properties are present:
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD_SALT`
   - `ADMIN_PASSWORD_HASH`
   - `ADMIN_TOKEN_SECRET`

## Rotating the Admin Password Later
Simply run `setupAdminCredentials('expo_admin', 'NEW_STRONG_PASSWORD')` temporarily, delete the temporary function, and save. Active sessions remain valid only until token expiry (8 hours) unless you also clear or regenerate `ADMIN_TOKEN_SECRET` in Script Properties.

## Accessing the Dashboard
- Visit `/admin` on your deployed website.
- Enter your configured `ADMIN_USERNAME` and password.
- Public users visiting the website cannot view student registrations or trigger any admin API action without a server-signed token.
