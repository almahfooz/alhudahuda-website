# Website support only

This service has no connection to the marketplace API, mobile support, user accounts or databases. It uses a dedicated website agent and random per-tab guest identities. The test pilot identities are excluded. The widget loads only when opened. A visitor starts a Nexconn session by pressing Start chat. Closing the panel keeps the session open for that tab. The agent inbox lists the most recent 50 direct channels and loads 50 messages per conversation. Keep the inbox open to see new messages. No alerts are sent to the mobile app.

## Local website test

Use Node 22+ in this directory. Install dependencies with npm ci and run npm test before starting the server. Copy the previous pilot's .env.local here, or copy .env.example to .env.local and add the two Nexconn variables privately. The local server generates a temporary agent password on startup when WEBSITE_AGENT_PASSWORD is absent. Keep the terminal private. Never commit credentials, upload .env.local or paste its contents or the password into chat.

Run npm start. Open http://127.0.0.1:4179/agent in a private browser window and sign in with the agent password. In the regular browser, visit http://127.0.0.1:4179/ and choose Live chat, then Start chat. Exchange test messages in both directions and try ?lang=ar. Verify a separate visitor profile cannot see earlier messages. Stop with Ctrl+C.

## Hosting

GitHub Pages serves the static website. Keep the service in a separate Node environment with its root set to website-chat. Install development dependencies for esbuild or build ahead of time and run node server.mjs. Configure WEBSITE_CHAT_ORIGIN as the service's HTTPS origin without a trailing slash, NEXCONN_APP_KEY, NEXCONN_APP_SECRET and a unique high-entropy WEBSITE_AGENT_PASSWORD of at least 20 characters in the hosting secret manager. Never expose the service's project directory as static content. The production server serves only its widget, login, client assets and endpoints. Only the two alhudahuda.com hostnames can frame the widget. Verify proxy IP handling, rate limits, Nexconn token lifetime, provider messaging restrictions, data disclosures and support access before enabling public traffic. The local limiter assumes one instance. Changing origin or App Secret changes the agent identity. Signing out disconnects the current agent client, without revoking other existing provider sessions.

Set the HTTPS origin in website-support.js only once hosted and tested. Leave the origin blank for WhatsApp-only public use. No app changes, shared backend changes or database migrations are required.
