# Collection enquiry setup

1. Create a Google Sheet. Open Extensions > Apps Script and paste `apps-script/Code.gs`.
2. In Project Settings > Script properties add `SHEET_ID`.
3. Deploy > New deployment > Web app. Execute as **Me**, access **Anyone**. Copy the `/exec` URL.
4. Copy `.env.example` to `.env.local`. Set `VITE_ENQUIRY_ENDPOINT` to that URL and `VITE_WHATSAPP_NUMBER` to the admin number (digits with country code, e.g. 91XXXXXXXXXX). Rebuild.

## WhatsApp
Free click-to-chat (wa.me). After the enquiry is saved, WhatsApp opens with the message filled in and the customer presses Send. No Meta business account, API or token is needed.

If you deployed an earlier version of `Code.gs`, paste the new one, then Deploy > Manage deployments > edit > New version, which keeps the same URL.
