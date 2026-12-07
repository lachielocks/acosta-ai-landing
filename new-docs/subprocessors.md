# Acosta AI — Subprocessors

**Version:** 1.2  
**Effective date:** 7 December 2026  
**Applies to:** Everyone who uses Acosta AI, and organisations that license it

*“Every outside company that receives your information or your requests when you use Acosta AI, what it gets, and where it is.”*

---

## 1. About this list

To run Acosta AI we use other companies (**subprocessors**) for hosting, sign-in, AI models, payments, email, error monitoring and a few smaller jobs. This page lists all of them, including small ones such as fonts and weather. For each one it says the organisation, a privacy contact, what we use it for, what information it receives, the lawful basis, and where it is located.

Where we don't control or can't confirm a location, we say **not specified** rather than guess. Many of these companies are based overseas or process data overseas. Our [Privacy Policy](https://acosta-ai.com/privacy) explains how that works under the Australian Privacy Principles (APP 8).

We don't sell your information to any of these companies, and we don't allow AI providers to train their models on your Acosta content under our commercial API terms.

We update this list when we add or remove a provider. If you have questions, email [support@acosta-ai.com](mailto:support@acosta-ai.com). Schools and organisations can also ask us for more detail at [sales@transnology.co](mailto:sales@transnology.co).

---

## 2. Core infrastructure

**Google (Firebase and Google Cloud): Cloud Firestore** (Google LLC)

- Contact: [Privacy and Security in Firebase](https://firebase.google.com/support/privacy)
- What we use it for: Our main database: profiles, settings, chats, study content, classes, usage counts and subscription status
- Information it receives: Everything we save in your account (see the Privacy Policy)
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Sydney, Australia (australia-southeast1)

**Google (Firebase and Google Cloud): Cloud Storage for Firebase** (Google LLC)

- Contact: [Privacy and Security in Firebase](https://firebase.google.com/support/privacy)
- What we use it for: Files and media you upload or that Acosta generates (attachments, images, music)
- Information it receives: Your uploaded files and generated media, plus file names
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Google (Firebase): Authentication** (Google LLC)

- Contact: [Privacy and Security in Firebase](https://firebase.google.com/support/privacy)
- What we use it for: Sign-in, passkeys, phone and two-factor verification, session tokens
- Information it receives: Email address, name, phone number (if you add one), sign-in provider details, a password hash if you use a password, passkey public keys, and sign-in activity such as IP address and time
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Google (Firebase): App Check** (Google LLC)

- Contact: [Privacy and Security in Firebase](https://firebase.google.com/support/privacy)
- What we use it for: Checks that requests come from the real Acosta app
- Information it receives: A short-lived check token
- Lawful basis: Needed to keep the service secure and working
- Location: Not specified

**Vercel** (Vercel Inc.)

- Contact: [Vercel Privacy Notice](https://vercel.com/legal/privacy-notice)
- What we use it for: Hosts the Acosta web app and our server functions
- Information it receives: Every request to Acosta, including IP address and device details, and the content of requests that our servers process (such as chat messages) as they pass through
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Server functions run in Sydney, Australia (syd1). Static files are served from Vercel's global network

**Vercel: Web Analytics and Speed Insights** (Vercel Inc.)

- Contact: [Vercel Privacy Notice](https://vercel.com/legal/privacy-notice)
- What we use it for: Counts page visits and measures how fast the app loads
- Information it receives: Page address, referrer, browser and device type, country, and performance measurements. No chat content
- Lawful basis: Needed to keep the service secure and working
- Location: Not specified

**Sentry** (Functional Software, Inc.)

- Contact: [Sentry Privacy Policy](https://sentry.io/privacy/)
- What we use it for: Error and performance monitoring, so we can find and fix crashes
- Information it receives: Error details (such as a stack trace and which release it happened in), device and browser information, and a pseudonymous account id. We don't send your email, name, IP address, chat messages, prompts or AI replies
- Lawful basis: Needed to keep the service secure and working
- Location: United States

**Cloudflare** (Cloudflare, Inc.)

- Contact: [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)
- What we use it for: DNS for our domains and protection against attacks
- Information it receives: Request details such as IP address (traffic to our domains)
- Lawful basis: Needed to provide the service (APP 6 primary purpose) and to keep the service secure and working
- Location: Global network

**Cloudflare: Turnstile** (Cloudflare, Inc.)

- Contact: [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)
- What we use it for: Checks that a visitor is a real person before issuing an App Check token
- Information it receives: A challenge result, IP address and browser details
- Lawful basis: Needed to keep the service secure and working
- Location: Global network

---

## 3. AI providers

When you chat, use voice, make images or music, run exam marking or use other AI features, the content of that request is sent to an AI provider. Which one depends on the feature and on whether another provider is needed as a backup.

**Google (Gemini API)** (Google LLC)

- Contact: [Google Privacy Policy](https://policies.google.com/privacy)
- What we use it for: Our main AI: Fast, Core and Thinking chat, study tools, exam and quiz marking, speech-to-text for voice, read-aloud, live voice, image generation and music generation
- Information it receives: Your messages, files, images and audio you send, relevant memories and profile details (such as year level and subjects) when they help the answer, and the AI's own earlier replies in the chat
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified (Google processes the Gemini API outside our control and may do so overseas)

**Google Search** (through Gemini grounding) (Google LLC)

- Contact: [Google Privacy Policy](https://policies.google.com/privacy)
- What we use it for: Looks up current information to ground some answers
- Information it receives: Parts of your question, used as search queries
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Anthropic (Claude)** (Anthropic PBC)

- Contact: [Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)
- What we use it for: Backup chat model if Gemini is unavailable or busy
- Information it receives: The same content as above for that request
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**OpenAI** (OpenAI OpCo, LLC)

- Contact: [OpenAI Privacy Policy](https://openai.com/policies/privacy-policy/)
- What we use it for: Backup chat model after Anthropic; image creation and editing
- Information it receives: The same content as above for that request, or your image prompt and any image you ask to edit
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

Under our paid, commercial API terms, these providers process your request to produce a reply and don't use it to train their foundation models. They may keep request logs for a limited time for abuse monitoring and reliability under their own policies.

---

## 4. Payments and email

**Stripe** (Stripe, LLC)

- Contact: [Stripe Privacy Policy](https://stripe.com/privacy)
- What we use it for: Card payments, subscriptions, top-ups, gifts, donations, the billing portal and invoices
- Information it receives: Your name, email address, card details (entered directly into Stripe, never stored by us), billing details, purchase history, and your Acosta account ID to link purchases to you. The Stripe payment form runs code loaded from Stripe's servers in your browser
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Resend** (Plus Five Five, Inc.)

- Contact: [Resend Privacy Policy](https://resend.com/legal/privacy-policy)
- What we use it for: Sends our emails, and holds our email list
- Information it receives: Your email address and name, your email topic choices, and the content of emails we send you (such as sign-in codes, welcome and purchase emails, family digest emails, school invites, and updates you've opted into)
- Lawful basis: Needed to provide the service (APP 6 primary purpose) for service emails. Your consent for optional updates and news
- Location: Not specified

---

## 5. Sign-in providers

If you choose one of these to sign in, it shares basic profile details with us and receives the fact that you signed in to Acosta.

**Google** (Google LLC)

- Contact: [Google Privacy Policy](https://policies.google.com/privacy)
- What we use it for: Optional "continue with Google" sign-in
- Information it receives: Your sign-in request. We receive back your name, email address and profile picture
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Microsoft** (Microsoft Corporation)

- Contact: [Microsoft Privacy Statement](https://www.microsoft.com/en-us/privacy/privacystatement)
- What we use it for: Optional "continue with Microsoft" sign-in
- Information it receives: Your sign-in request. We receive back your name, email address and profile picture
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**GitHub** (GitHub, Inc.)

- Contact: [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- What we use it for: Optional "continue with GitHub" sign-in
- Information it receives: Your sign-in request. We receive back your name, email address and profile picture
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Phone and SMS delivery** (through Firebase Authentication) (Google LLC)

- Contact: [Privacy and Security in Firebase](https://firebase.google.com/support/privacy)
- What we use it for: Optional phone sign-in and two-factor codes
- Information it receives: Your phone number and the verification code. Delivery goes through Google and mobile carriers
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Google reCAPTCHA** (through Firebase Authentication) (Google LLC)

- Contact: [Google Privacy Policy](https://policies.google.com/privacy)
- What we use it for: Protects phone sign-in from abuse
- Information it receives: Browser, device and interaction signals, and IP address
- Lawful basis: Needed to keep the service secure and working
- Location: Not specified

---

## 6. Features you choose to use

These only receive information when you use the feature.

**Notion** (Notion Labs, Inc.)

- Contact: [Notion Privacy Policy](https://www.notion.com/trust/privacy-policy)
- What we use it for: Optional connection to read or write the Notion pages you choose
- Information it receives: An access token you authorise, and the page content Acosta reads or writes at your request
- Lawful basis: Your consent
- Location: Not specified

**Craft** (Craft Docs, Ltd.)

- Contact: [Craft Privacy Policy](https://www.craft.do/privacy)
- What we use it for: Optional connection (through an MCP server)
- Information it receives: An access token you authorise, and the content Acosta reads or writes at your request
- Lawful basis: Your consent
- Location: Not specified

**GitHub (Copilot MCP and GitHub API)** (GitHub, Inc.)

- Contact: [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- What we use it for: Optional connection to use GitHub tools in chat
- Information it receives: An access token you provide, and the requests Acosta makes to GitHub for you
- Lawful basis: Your consent
- Location: Not specified

**Other connected app servers** (the provider you choose)

- Contact: That provider's own privacy policy
- What we use it for: If you add your own MCP server in Settings, Acosta connects to the address you give
- Information it receives: Any tool request Acosta sends on your behalf, and the token or credentials you set
- Lawful basis: Your consent
- Location: Whatever you choose. We don't control it

**YouTube** (Google LLC)

- Contact: [Google Privacy Policy](https://policies.google.com/privacy)
- What we use it for: Fetches a video's transcript when you share a YouTube link
- Information it receives: The video link or ID, and our server's IP address
- Lawful basis: Your consent
- Location: Not specified

**Open-Meteo** (OpenMeteo GmbH)

- Contact: [Open-Meteo Terms and Privacy](https://open-meteo.com/en/terms)
- What we use it for: Weather for the Home screen weather widget
- Information it receives: Your device's coordinates, if you allow location access
- Lawful basis: Your consent
- Location: Not specified

**BigDataCloud** (BigDataCloud Pty Ltd)

- Contact: [BigDataCloud Privacy and Cookie Policy](https://www.bigdatacloud.com/privacy-and-cookie-policy)
- What we use it for: Turns coordinates into a town name for the weather widget
- Information it receives: Your device's coordinates, if you allow location access. The request comes from your browser
- Lawful basis: Your consent
- Location: Not specified

**Your browser's speech service** (your browser vendor, for example Google LLC in Chrome)

- Contact: That vendor's privacy policy, for example the [Google Privacy Policy](https://policies.google.com/privacy) in Chrome
- What we use it for: Text dictation in the message box (voice typing)
- Information it receives: Your speech, sent by your browser to its own speech recognition service (for example Google in Chrome) under that vendor's terms
- Lawful basis: Your consent
- Location: Depends on your browser

---

## 7. Fonts, code libraries and images loaded in your browser

When you use Acosta AI, your browser requests some files directly from these companies. They receive your IP address, browser and device details and the address of the page, as with any website. They don't receive your account details or content.

**Google Fonts** (fonts.googleapis.com, fonts.gstatic.com) (Google LLC)

- Contact: [Google Privacy Policy](https://policies.google.com/privacy)
- What we use it for: Fonts used across the app
- Information it receives: IP address, browser details, referrer
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Global network

**esm.sh** (open-source project; no published company privacy policy)

- Contact: [esm.sh on GitHub](https://github.com/esm-dev/esm.sh)
- What we use it for: Loads the code-highlighting library (Shiki) when the app opens
- Information it receives: IP address, browser details, referrer
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**jsDelivr** (jsDelivr)

- Contact: [jsDelivr Privacy Policy](https://www.jsdelivr.com/terms/privacy-policy)
- What we use it for: Loads the Python runtime (Pyodide) only when you run Python code in the app
- Information it receives: IP address, browser details, referrer. Your code runs in your browser and isn't sent
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Global network

**Wikimedia** (upload.wikimedia.org) (Wikimedia Foundation, Inc.)

- Contact: [Wikimedia Foundation Privacy Policy](https://foundation.wikimedia.org/wiki/Policy:Privacy_policy)
- What we use it for: Displays the Notion logo in Settings
- Information it receives: IP address, browser details, referrer
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

**Leonardo AI** (cdn.leonardo.ai) (Leonardo Interactive Pty Ltd)

- Contact: [Leonardo.Ai Privacy Policy](https://leonardo.ai/privacy-policy)
- What we use it for: Hosts some older generated images, which our server fetches so you can still see them. We no longer send new image requests to Leonardo
- Information it receives: The request for the image file
- Lawful basis: Needed to provide the service (APP 6 primary purpose)
- Location: Not specified

---

## 8. Services we call that don't receive your information

For completeness, our systems also call these services for internal reasons. They don't receive any personal information about you or your content:

- OpenAI, Anthropic and Google Cloud billing and cost reporting, which we use to track what we spend;
- the Reserve Bank of Australia exchange rate file, used for cost reporting.

---

## 9. Our own services

Files and some links are served from our own domains (acosta-ai.com, app.acosta-ai.com and files.acosta-ai.com). Our own domains are covered by Vercel and Cloudflare above.

---

## 10. Changes to this list

We update this list before or when we start using a new provider that receives personal information, and change the version number and effective date above. If a change would significantly affect how we handle information about you, we will also let you know in the app or by email.

Acosta AI is a [Transnology](https://transnology.co) company.  
Lachlan Thurlow trading as Transnology and Acosta AI (ABN 59 312 943 638).
