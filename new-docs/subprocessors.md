# Acosta AI — Subprocessors

**Version:** 1.1  
**Effective date:** 7 December 2026  
**Applies to:** Everyone who uses Acosta AI, and organisations that license it

*“Every outside company that receives your information or your requests when you use Acosta AI, what it gets, and where it is.”*

---

## 1. About this list

To run Acosta AI we use other companies (**subprocessors**) for hosting, sign-in, AI models, payments, email, error monitoring and a few smaller jobs. This page lists all of them, including small ones such as fonts and weather. For each one it says what we use it for, what information it receives, and where it is located.

Where we don't control or can't confirm a location, we say **not specified** rather than guess. Many of these companies are based overseas or process data overseas. Our [Privacy Policy](https://acosta-ai.com/privacy) explains how that works under the Australian Privacy Principles (APP 8).

We don't sell your information to any of these companies, and we don't allow AI providers to train their models on your Acosta content under our commercial API terms.

We update this list when we add or remove a provider. If you have questions, email [support@acosta-ai.com](mailto:support@acosta-ai.com). Schools and organisations can also ask us for more detail at [sales@transnology.co](mailto:sales@transnology.co).

---

## 2. Core infrastructure

| Provider | What we use it for | Information it receives | Location |
|---|---|---|---|
| **Google (Firebase and Google Cloud)**: Cloud Firestore | Our main database: profiles, settings, chats, study content, classes, usage counts and subscription status | Everything we save in your account (see the Privacy Policy) | Sydney, Australia (australia-southeast1) |
| **Google (Firebase and Google Cloud)**: Cloud Storage for Firebase | Files and media you upload or that Acosta generates (attachments, images, music) | Your uploaded files and generated media, plus file names | Not specified |
| **Google (Firebase)**: Authentication | Sign-in, passkeys, phone and two-factor verification, session tokens | Email address, name, phone number (if you add one), sign-in provider details, a password hash if you use a password, passkey public keys, and sign-in activity such as IP address and time | Not specified |
| **Google (Firebase)**: App Check | Checks that requests come from the real Acosta app | A short-lived check token | Not specified |
| **Vercel** | Hosts the Acosta web app and our server functions | Every request to Acosta, including IP address and device details, and the content of requests that our servers process (such as chat messages) as they pass through | Server functions run in Sydney, Australia (syd1). Static files are served from Vercel's global network |
| **Vercel**: Web Analytics and Speed Insights | Counts page visits and measures how fast the app loads | Page address, referrer, browser and device type, country, and performance measurements. No chat content | Not specified |
| **Sentry** (Functional Software, Inc.) | Error and performance monitoring, so we can find and fix crashes | Error details (such as a stack trace and which release it happened in), device and browser information, and a pseudonymous account id. We don't send your email, name, IP address, chat messages, prompts or AI replies | United States |
| **Cloudflare** | DNS for our domains and protection against attacks | Request details such as IP address (traffic to our domains) | Global network |
| **Cloudflare**: Turnstile | Checks that a visitor is a real person before issuing an App Check token | A challenge result, IP address and browser details | Global network |

---

## 3. AI providers

When you chat, use voice, make images or music, run exam marking or use other AI features, the content of that request is sent to an AI provider. Which one depends on the feature and on whether another provider is needed as a backup.

| Provider | What we use it for | Information it receives | Location |
|---|---|---|---|
| **Google (Gemini API)** | Our main AI: Fast, Core and Thinking chat, study tools, exam and quiz marking, speech-to-text for voice, read-aloud, live voice, image generation and music generation | Your messages, files, images and audio you send, relevant memories and profile details (such as year level and subjects) when they help the answer, and the AI's own earlier replies in the chat | Not specified (Google processes the Gemini API outside our control and may do so overseas) |
| **Google Search** (through Gemini grounding) | Looks up current information to ground some answers | Parts of your question, used as search queries | Not specified |
| **Anthropic (Claude)** | Backup chat model if Gemini is unavailable or busy | The same content as above for that request | Not specified |
| **OpenAI** | Backup chat model after Anthropic; image creation and editing | The same content as above for that request, or your image prompt and any image you ask to edit | Not specified |

Under our paid, commercial API terms, these providers process your request to produce a reply and don't use it to train their foundation models. They may keep request logs for a limited time for abuse monitoring and reliability under their own policies.

---

## 4. Payments and email

| Provider | What we use it for | Information it receives | Location |
|---|---|---|---|
| **Stripe** (including Stripe.js and Stripe Climate) | Card payments, subscriptions, top-ups, gifts, donations, the billing portal and invoices | Your name, email address, card details (entered directly into Stripe, never stored by us), billing details, purchase history, and your Acosta account ID to link purchases to you. The Stripe payment form runs code loaded from Stripe's servers in your browser | Not specified |
| **Resend** | Sends our emails, and holds our email list | Your email address and name, your email topic choices, and the content of emails we send you (such as sign-in codes, welcome and purchase emails, family digest emails, school invites, and updates you've opted into) | Not specified |

---

## 5. Sign-in providers

If you choose one of these to sign in, it shares basic profile details with us and receives the fact that you signed in to Acosta.

| Provider | What we use it for | Information it receives | Location |
|---|---|---|---|
| **Google, Microsoft and GitHub** (sign-in) | Optional "continue with" sign-in | Your sign-in request. We receive back your name, email address and profile picture | Not specified |
| **Phone and SMS delivery** (through Firebase Authentication) | Optional phone sign-in and two-factor codes | Your phone number and the verification code. Delivery goes through Google and mobile carriers | Not specified |
| **Google reCAPTCHA** (through Firebase Authentication) | Protects phone sign-in from abuse | Browser, device and interaction signals, and IP address | Not specified |

---

## 6. Features you choose to use

These only receive information when you use the feature.

| Provider | What we use it for | Information it receives | Location |
|---|---|---|---|
| **Notion** | Optional connection to read or write the Notion pages you choose | An access token you authorise, and the page content Acosta reads or writes at your request | Not specified |
| **Craft** | Optional connection (through an MCP server) | An access token you authorise, and the content Acosta reads or writes at your request | Not specified |
| **GitHub (Copilot MCP and GitHub API)** | Optional connection to use GitHub tools in chat | An access token you provide, and the requests Acosta makes to GitHub for you | Not specified |
| **Other connected app servers** | If you add your own MCP server in Settings, Acosta connects to the address you give | Any tool request Acosta sends on your behalf, and the token or credentials you set | Whatever you choose. We don't control it |
| **YouTube** | Fetches a video's transcript when you share a YouTube link | The video link or ID, and our server's IP address | Not specified |
| **Open-Meteo** | Weather for the Home screen weather widget | Your device's coordinates, if you allow location access | Not specified |
| **BigDataCloud** | Turns coordinates into a town name for the weather widget | Your device's coordinates, if you allow location access. The request comes from your browser | Not specified |
| **Your browser's speech service** | Text dictation in the message box (voice typing) | Your speech, sent by your browser to its own speech recognition service (for example Google in Chrome) under that vendor's terms | Depends on your browser |

---

## 7. Fonts, code libraries and images loaded in your browser

When you use Acosta AI, your browser requests some files directly from these companies. They receive your IP address, browser and device details and the address of the page, as with any website. They don't receive your account details or content.

| Provider | What we use it for | Information it receives | Location |
|---|---|---|---|
| **Google Fonts** (fonts.googleapis.com, fonts.gstatic.com) | Fonts used across the app | IP address, browser details, referrer | Global network |
| **esm.sh** | Loads the code-highlighting library (Shiki) when the app opens | IP address, browser details, referrer | Not specified |
| **jsDelivr** | Loads the Python runtime (Pyodide) only when you run Python code in the app | IP address, browser details, referrer. Your code runs in your browser and isn't sent | Global network |
| **Wikimedia (upload.wikimedia.org)** | Displays the Notion logo in Settings | IP address, browser details, referrer | Not specified |
| **Leonardo AI (cdn.leonardo.ai)** | Hosts some older generated images, which our server fetches so you can still see them. We no longer send new image requests to Leonardo | The request for the image file | Not specified |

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
