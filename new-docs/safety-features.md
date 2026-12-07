# Safety Features

**Version:** 1.1  
**Effective date:** 5 December 2026  
**Applies to:** All users of Acosta AI, including consumer accounts and Authorised Users under enterprise arrangements.

*“Safety and ethics are foundational pillars. Explore built-in guardrails for Academic Integrity, Crisis Detection, and the Acosta Guardian wellbeing system.”*

We've built Acosta AI with safety and ethics as foundational pillars. Below is a breakdown of the active protection systems designed to keep students secure, focused, and mentally healthy.

---

### 1. Acosta Guardian
*Built-In Wellbeing & Workload Protection System*

The Guardian Service is a background monitor that looks out for student well-being during long study sessions.
- It tracks session duration, interaction intensity, and signs of study fatigue.
- If burnout is detected, Guardian triggers supportive intervention overlays, suggesting breaks, hydration, or a shift in study methods.

---

### 2. Academic Integrity

Acosta AI is an educational tool designed to foster independent thought.
- **Refuses "Write my essay" commands:** The AI is strictly instructed to reject requests for complete essays or assignments.
- **Socratic Guidance:** Instead of giving answers, it offers outlines, critiques, and guiding questions.
- **Masquerade Detection:** The system recognizes attempts to disguise homework as hobbies or games to bypass rules.
- **Exam Integrity:** Detects and verifies raw exam papers. In Exam Sim mode, we enforce anti-cheat mechanisms by logging tab switches and hiding the context menu to ensure a focused environment.

---

### 3. Crisis Detection

We prioritize the mental health of our users above all else.
- **Recognizes distress:** The AI is trained to recognize signs of self-harm, severe distress, or depressive language in prompts.
- **Supportive notifications & cards:** When a crisis is detected, the system shows a sticky support notification alongside a compact in-chat card, plus a slim reopen chip in the thread after dismissing.
- **Direct resources:** We provide one-tap links to Lifeline (`13 11 14`), Kids Helpline (`1800 55 1800` and website), and Beyond Blue.

---

### 4. Smoking and vaping

Many Acosta users are school students. If someone asks whether they should smoke, vape, or try nicotine products, Acosta is instructed to say no clearly and briefly, without lecturing or insulting them, and shows a dismissible quit-support notification (at most once per chat) with one-tap links to Quitline (`13 7848`) and [iCanQuit](https://www.icanquit.com.au/), plus a slim reopen chip in the thread. Factual or school assignment questions still get a straight educational answer, including the harms, without showing the quit notification.

---

### 5. PII Protection

Protecting Personally Identifiable Information (PII) is critical, especially for younger students.
- **Pre-send scanning:** Before a chat message is sent to an AI model, Acosta checks its text for likely personal or account details.
- **Data detection:** The check looks for Australian and New Zealand phone numbers, email addresses, Luhn-valid card numbers, Australian Tax File Numbers, Medicare numbers, basic street addresses, and common API keys or long secret tokens. It avoids common maths expressions and quiz-number contexts.
- **Redaction choice:** If a match is found, an inline warning offers to replace each match with a descriptive placeholder, or let the message through unchanged.
- **Scope:** The composer check scans message text, not uploaded file contents. Memory saves have a separate server-side check that redacts detected details before writing them to the account.

---

### 6. Responsible Imagery

Image generation (powered by our AI partners) comes with strict guardrails.
- **SynthID watermarking:** All AI-generated images contain SynthID watermarks to ensure transparency and traceability.
- **Person filter:** Strict filters prevent the generation of deepfakes or likenesses of real individuals.
- **Content blocks:** Absolute blocks on the generation of violent, sexually explicit, or otherwise harmful visual content.

---

### 7. Session Security

To protect your account and data—especially if you are using shared computers in a school library or classroom—Acosta AI features automatic session management.
- **Inactivity Timeout:** We automatically log you out after a period of inactivity.
- **Configurable:** This interval is configurable in your Settings, defaulting to 30 minutes.

---

### 8. Shared spaces

Classes, study groups and Live Quiz exist so people can study together. Class chat and similar messages are checked against a language filter to keep them school-appropriate. If someone behaves badly, you can leave the group and tell us.

---

For how these systems use your information, see our [Privacy Policy](https://acosta-ai.com/privacy). For the rules for using Acosta, see our [Terms of Service](https://acosta-ai.com/terms).

For any safety concerns, bug reports, or to flag inappropriate behavior, please contact: **[support@acosta-ai.com](mailto:support@acosta-ai.com)**.

Acosta AI is a [Transnology](https://transnology.co) company.
Lachlan Thurlow trading as Transnology and Acosta AI (ABN 59 312 943 638).
