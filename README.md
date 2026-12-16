# Illuminate

Interactive lessons for high school engineering, medical, science, math, Spanish and English courses, guided by Watt.

## Files

| File | What it is |
|---|---|
| `index.html` | The page itself (small, loads fast) |
| `app.js` | The app: lessons, Watt, Pro, owner panel and everything else |
| `app.css` | The site's styles |
| `founder.jpg` | Photo for Meet the founder (loads only when someone scrolls to it) |
| `settings.json` | PayPal, Google sign-in and GitHub settings, edited from the owner panel |
| `promo.json` | The live promo code (stored only as a salted hash) |
| `favicon.svg` | Lightbulb icon |
| `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` | Let people install Illuminate as an app and use it offline |
| `og-image.png` | The preview picture when someone shares a link to Illuminate |
| `robots.txt`, `sitemap.xml` | Help Google find and list the site |
| `tests/check.js`, `.github/workflows/check.yml` | Automatic checks that run on GitHub after every change |
| `.github/workflows/emails.yml`, `.github/scripts/send-emails.js` | Sends streak reminders and weekly reports (after you add 3 secrets, below) |
| `.github/workflows/domain.yml`, `.github/scripts/set-domain.js` | Switches the site's links to a new address (Cloudflare Pages or your own domain) with one click |
| `_headers` | Caching and security settings for Cloudflare (GitHub Pages ignores it) |
| `wrangler.jsonc`, `.assetsignore` | Tell Cloudflare to serve the site's files as-is, and which repo files to keep private |

## How learning is organized

| Subject | Sections | Lessons |
|---|---|---|
| Math | 6 | 4,056 |
| Science | 10 | 4,160 |
| Engineering | 11 | 4,004 |
| Medical | 8 | 4,160 |
| Spanish | 6 | 4,056 |
| English | 15 | 4,290 |

- Similar courses are combined into one section (for example, Biology and AP Biology form Biology; three physics courses form Physics).
- Each section has units of 26 lessons plus a treasure chest. Questions come from built-in generators and question banks, so lessons and tests are different every time.
- **Section tests:** pass 15 questions with fewer than three mistakes to skip a section (and everything before it). Retake anytime.
- **Final test:** unlocks after every section in a subject is done. 30 questions from all sections; 80% or higher earns a certificate that shows the learner's score. Retake anytime; the best score is kept.
- Certificates are unofficial. Each one says it is not an academic credential and is not issued or endorsed by any school or accrediting organization.

## 1. Put it on GitHub Pages

1. Create a repository in your organization and upload all four files to the root.
2. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
3. After a minute the site is live at `https://YOUR-ORG.github.io/YOUR-REPO/`.

## 1b. Move to Cloudflare Pages (recommended before you market Illuminate)

GitHub Pages doesn't allow sites whose main purpose is selling things (Illuminate sells Pro), and it has a soft limit of 100 GB of traffic a month. Cloudflare Pages is free, has no bandwidth limit, and deploys straight from this same GitHub repo, so you keep working exactly as you do now.

1. **Create a free account** at dash.cloudflare.com. (If you're under 18, a parent or guardian may need to create it.)
2. Make sure `wrangler.jsonc` and `.assetsignore` are in the repo (they tell Cloudflare to serve the site's files as-is and to keep repo-only files like this README private).
3. In the dashboard: **Compute › Workers & Pages › Create application › Import a repository**. Sign in with GitHub, allow the `illuminate-with-watt` organization, and pick `illuminate`.
4. On "Set up your application": Project name `illuminate`, **Build command** empty, **Deploy command** `npx wrangler deploy` (the default), turn **Enable Preview builds** off, Path `/`. Click **Deploy**. You get an address like `https://illuminate.YOUR-NAME.workers.dev` (shown on the project page). Open it and check the site works.
5. **Firebase › Authentication › Settings › Authorized domains › Add domain**: add your new address (like `illuminate.YOUR-NAME.workers.dev`). Without this, Google sign-in won't work on the new address. If you set up AI Watt, also add it to your reCAPTCHA key.
6. On GitHub: **Actions › Use my address › Run workflow**, and type the address without `https://` (like `illuminate.YOUR-NAME.workers.dev`). This updates the links Google and sharing previews use. Cloudflare redeploys by itself.
7. Open the owner panel **on the new address** › **Publishing › Site address**, enter the new address and save (then publish settings.json as usual). From then on, anyone who opens the old github.io address sees a short "Illuminate has moved" note and is taken to the same page on the new address. Reminder emails use the new address too.
8. Leave GitHub Pages turned on, so old links keep redirecting. Update your YouTube description and other links to the new address.

Good to know:
- Everything you publish from the owner panel still goes to GitHub, and Cloudflare redeploys within a minute or two. The free plan allows a limited number of builds each month (more than enough for normal publishing).
- Signed-in learners keep everything: their progress is in their account. Guest progress, the cookie notice choice and theme were stored on the old address, so guests start fresh on the new one (they can sign up on the old address first to keep their progress).
- Anyone who installed Illuminate as an app from the old address should reinstall it from the new one.
- Your owner login on the new address works the same way; settings saved "in this browser only" need to be saved again there.

## 2. Owner panel

Open the footer link **Owner login**, or add `#owner` to the address. The username and password were given to you in the chat. Only hashes of them are stored in `index.html`. After 5 wrong tries the login locks for 5 minutes, then longer.

| Tab | What it does |
|---|---|
| Promo code | Make or change the code that gives free Pro (30 days by default), set an expiry, turn it on or off |
| PayPal | Add or change the PayPal account: Client ID, currency and the four subscription plan IDs |
| Google sign-in | Turn on “Continue with Google” and password-reset emails (Firebase) |
| Publishing | Connect your repo with a GitHub token so the panel can save changes for everyone |
| Learners | See accounts on this device, gift or remove Pro |
| Security | Make a new owner username and password |

Changes take effect in your browser right away. To make them work for every visitor, either connect **Publishing** (one click per change) or copy the JSON the panel shows into `promo.json` / `settings.json` and commit it.

The GitHub token needs **Repository access: only this repo** and **Contents: read and write**. It is kept in memory only and forgotten when the tab closes.

## 3. PayPal

1. At **developer.paypal.com → Apps & Credentials → Live**, create an app and copy its **Client ID** (a public ID).
2. In your PayPal business account, go to **Pay & Get Paid → Subscriptions → Subscription plans** and create four plans: Pro monthly $11.99, Pro annual $79.99, Family monthly $15.99, Family annual $109.99.
3. Paste the Client ID and the four plan IDs (they start with `P-`) into **Owner panel → PayPal**, then publish.

To move payments to a different PayPal account, paste that account's Client ID and plan IDs instead.

## 4. Cloud accounts (sign in on any device)

Until this is set up, accounts are saved only in each visitor's browser, and clearing it erases them. Connect a free Firebase project and every account is saved online instead. Learners can sign in on any device, or after clearing their browser history, and all their progress comes back. This also turns on “Continue with Google” and password-reset emails.

1. Create a project at **console.firebase.google.com** and add a **Web app**.
2. In **Authentication → Sign-in method**, turn on **Email/Password** and **Google**.
3. In **Authentication → Settings → Authorized domains**, add `YOUR-ORG.github.io`.
4. In **Firestore Database**, create a database. In its **Rules** tab, paste these rules and publish:

Use the full rules in the “Online friends, leagues, classes and Pro Family” section below.

5. Paste `apiKey`, `authDomain`, `projectId` and `appId` into **Owner panel → Accounts & sync**, save, and publish `settings.json`.

How it behaves once it's on:

- New accounts need an email address (or Google).
- Progress saves to the account about a second after each change, and right away when the tab is closed.
- If two devices disagree, the newer copy in the cloud wins, so an old device never overwrites newer progress.
- Accounts that were created before Firebase was connected move to the cloud the first time their owner signs in.
- Each learner can only read and write their own data. The Firebase values are public by design; the rules above are what protect the data.

## Online friends, leagues, classes and Pro Family

With cloud accounts on, these work across devices:
- **Friends:** friend codes find any learner, and follows and high fives reach them on any device.
- **Leagues:** each week's league shows real learners, filled in with clearly labeled practice rivals when it's quiet.
- **Pro Family:** the family manager adds members by friend code.
- **Classes:** teachers create a class, share its 6-character code, assign sections with due dates, and see each student's progress on those sections. Students join from **Classes › Join a class**.

**Update your Firestore rules** (Firebase › Firestore Database › Rules) to this full version, then click **Publish**. It includes everything from before, plus parent view and reports.

Easiest way: in the owner panel, open **Reports**, save your admin email (the email of your own Illuminate account), then go to **Accounts & sync** and copy the rules from there. Your email is already filled in. If you copy from below instead, replace `ADMIN_EMAIL` with your email in lowercase.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() { return request.auth != null; }
    function me(uid) { return signedIn() && request.auth.uid == uid; }

    // Each learner's saved progress: only they can read or change it.
    match /learners/{uid} {
      allow read, write: if me(uid);
    }
    // Free trials and promo codes: one record per email that can't be changed or deleted.
    match /claims/{claimId} {
      function ownEmail() {
        return signedIn() && request.auth.token.email != null
          && claimId.split(':')[0] == request.auth.token.email.lower();
      }
      allow get: if ownEmail();
      allow create: if ownEmail() && request.auth.token.email_verified == true
        && request.resource.data.uid == request.auth.uid;
    }
    // Public profile (name, lightbulb, XP, streak, league) for friends and leagues.
    match /profiles/{uid} {
      allow read: if signedIn();
      allow write: if me(uid);
    }
    // Friend codes point to a learner.
    match /codes/{code} {
      allow get: if signedIn();
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid;
    }
    // Follows and high fives: anyone signed in can send; only the receiver can read or clear them.
    match /inbox/{uid}/items/{item} {
      allow create: if signedIn() && request.resource.data.from == request.auth.uid;
      allow read, delete: if me(uid);
    }
    // Pro Family: the family manager adds and removes members.
    match /famMembers/{uid} {
      allow get: if me(uid) || (signedIn() && resource.data.owner == request.auth.uid);
      allow create: if signedIn() && request.resource.data.owner == request.auth.uid;
      allow update, delete: if signedIn() && resource.data.owner == request.auth.uid;
    }
    // Anonymous question statistics: small counter bumps only, readable by signed-in users.
    match /qstats/{k} {
      allow read: if signedIn();
      allow create, update: if signedIn()
        && request.resource.data.keys().hasOnly(['n', 'miss'])
        && request.resource.data.n is int && request.resource.data.miss is int
        && request.resource.data.n - (resource == null ? 0 : resource.data.n) >= 1
        && request.resource.data.n - (resource == null ? 0 : resource.data.n) <= 40
        && request.resource.data.miss - (resource == null ? 0 : resource.data.miss) >= 0
        && request.resource.data.miss - (resource == null ? 0 : resource.data.miss)
           <= request.resource.data.n - (resource == null ? 0 : resource.data.n);
    }
    match /secstats/{k} {
      allow read: if signedIn();
      allow create, update: if signedIn()
        && request.resource.data.keys().hasOnly(['starts', 'done'])
        && request.resource.data.starts is int && request.resource.data.done is int
        && request.resource.data.starts - (resource == null ? 0 : resource.data.starts) >= 0
        && request.resource.data.starts - (resource == null ? 0 : resource.data.starts) <= 5
        && request.resource.data.done - (resource == null ? 0 : resource.data.done) >= 0
        && request.resource.data.done - (resource == null ? 0 : resource.data.done) <= 5;
    }
    // Email reminders: each learner manages their own settings, for their own verified email.
    match /mail/{uid} {
      allow read, delete: if signedIn() && request.auth.uid == uid;
      allow create, update: if signedIn() && request.auth.uid == uid
        && request.auth.token.email_verified == true
        && request.resource.data.email == request.auth.token.email;
    }
    // One-click unsubscribe and parent confirmation links (no sign-in needed).
    match /unsub/{token} {
      allow create: if token.size() >= 20 && request.resource.data.keys().hasOnly(['at']);
    }
    match /pconfirm/{token} {
      allow create: if token.size() >= 20 && request.resource.data.keys().hasOnly(['at']);
    }
    // Parent view: a teen shares a private 12-character code; anyone with the code can read the summary.
    match /summaries/{code} {
      allow get: if signedIn();
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid;
      allow update, delete: if signedIn() && resource.data.uid == request.auth.uid;
    }
    // Reports about questions or learners: anyone signed in can send; only the site admin can read.
    match /reports/{id} {
      allow create: if signedIn() && request.resource.data.by == request.auth.uid;
      allow read, delete: if signedIn() && request.auth.token.email_verified == true
        && request.auth.token.email.lower() == 'ADMIN_EMAIL';
    }
    // Classes: teachers own the class; students manage their own membership.
    match /classes/{code} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.teacher == request.auth.uid;
      allow update, delete: if signedIn() && resource.data.teacher == request.auth.uid;
      match /members/{uid} {
        function teacher() { return get(/databases/$(database)/documents/classes/$(code)).data.teacher == request.auth.uid; }
        allow create, update: if me(uid);
        allow read, delete: if me(uid) || (signedIn() && teacher());
      }
    }
  }
}
```

## Free trial and promo codes (once per person)

- **7-day free trial:** started from the Pro page, the pricing section, or any Pro feature. It needs no payment details and ends on its own.
- **Promo codes:** each code works once per person. Saving a new code turns the old one off right away.
- **How reuse is blocked:** each use is recorded against the learner's email in Firestore. Learners can't change or delete that record, so resetting or deleting an account doesn't make it usable again. Email accounts must be verified first.

## Watt with the learner's own AI key

Any learner can connect their own AI account in **Profile › Watt’s AI brain**: Claude (Anthropic), OpenAI, Google Gemini, or any OpenAI-compatible service such as OpenRouter or Groq.
- **What they get:** Watt answers any study question in the chat, and the "Ask Watt (AI)" button explains any practice question, with no daily limit.
- **Where the key lives:** it's saved only in that browser, never in their account or your Firebase, and is sent only to the provider they pick. Your site pays nothing.
- **Billing and age rules:** the learner's provider bills them, usually a fraction of a cent per question. Most providers require API account holders to be 18 or older, so younger learners should ask a parent to create the key. The settings screen says this.
- **Subscriptions aren't keys:** a chat subscription such as Claude Pro or ChatGPT Plus doesn't include an API key. Keys come from platform.claude.com, platform.openai.com or aistudio.google.com.
- **Defaults:** `claude-haiku-5-5`, `gpt-6.2-sol` and `gemini-3.8-flash`. Learners can type a different model name.

## AI Watt (off until you turn it on)

Watt can answer learning questions and explain any practice question with Google Gemini through Firebase AI Logic. Questions about the site itself keep Watt's built-in answers. Free learners get 5 AI questions a day and Pro learners get up to 150, and you can change the free limit.

**Before you turn it on, read this.** Google's Gemini Developer API (the free option) requires the developer to be 18 or older. Its terms also bar apps likely to be used by people under 18, and on the free tier Google may use what people type to improve its products, with human review. Illuminate is built for teens, so:
1. Have an adult (18+, like a parent) own the Firebase project and accept Google's terms.
2. Upgrade the project to the pay-as-you-go **Blaze** plan and choose the **Agent Platform (Vertex AI) Gemini API** provider, where Google doesn't use prompts to train its models. Set a budget alert in Google Cloud Billing, because usage is billed per question.

Setup:
1. In Firebase, open **AI Services › AI Logic › Get started**, and choose the **Agent Platform (Vertex AI) Gemini API**.
2. Turn on **App Check** (Security › App Check). Register your site with **reCAPTCHA v3**: create a v3 key at google.com/recaptcha/admin for your GitHub Pages domain, and paste the secret key into App Check.
3. In **Owner panel › AI Watt**, tick **Turn on AI Watt**, choose the provider, paste the reCAPTCHA **site** key, click **Save**, then click **Test AI Watt**. Publish `settings.json` when it works.

## Install as an app, offline use and reminders

- **Install:** Illuminate can be installed from Chrome, Edge or Android (install button in the address bar or menu), or on iPhone with Safari › Share › Add to Home Screen. Learners also see an **Install** button in Profile.
- **Offline:** `sw.js` keeps a copy of the app so lessons open without a connection, and progress syncs when they're back online.
- **Daily reminder:** Profile › Daily reminder adds a repeating event to the learner's own calendar app. Reminder emails would need a server, so they aren't included.

## Custom domain (when you buy one)

**If you're on Cloudflare Pages (recommended):** in your Pages project, open **Custom domains › Set up a custom domain**, enter the domain and follow the steps (if the domain is registered with Cloudflare, it sets up DNS for you). Then do steps 5–7 of "Move to Cloudflare Pages" with the new domain.

**If you're still on GitHub Pages:**

1. Buy a domain from any registrar (for example, illuminate-learn.com).
2. In your repo, open **Settings › Pages › Custom domain**, enter the domain and click **Save**. GitHub adds a `CNAME` file for you.
3. At your registrar, add DNS records:
   - For the bare domain: four **A** records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - For `www`: a **CNAME** record pointing to `illuminate-with-watt.github.io`.
4. Back in Pages settings, tick **Enforce HTTPS** once it's available (this can take up to a day).
5. In Firebase › Authentication › Settings › Authorized domains, add the new domain. If you set up AI Watt, add it to your reCAPTCHA key too.

Note: with a custom domain, the site moves from `/illuminate/` to the root of your domain, and links automatically follow.

## Accessibility

Every page was checked with the axe accessibility checker against WCAG 2.1 AA, in light and dark mode, and the issues it found were fixed: color contrast, form labels, keyboard access and ARIA roles. Watt, lessons, labs and SAT practice can all be used with a keyboard.

## Limits of a static site

- **Pro and payments:** Pro is unlocked in the learner's browser after PayPal checkout, so a determined, tech-savvy person could unlock it for free. Closing that gap needs a server that confirms each subscription with PayPal (Firebase Cloud Functions on the Blaze plan).
- **Daily AI limits:** these are also counted in the browser.
- **Reminder emails:** these need a server.

## Prices and the comparison chart

- Pro is $6.99 a month or $49.99 a year; Pro Family is $9.99 a month or $79.99 a year. Create your four PayPal subscription plans at these prices.
- Change any price, and the Brilliant and Duolingo prices in the comparison chart, in **Owner panel › PayPal & prices**, then publish `settings.json`. The chart shows the date you last checked, and leaves out any price a company doesn't publish.

## Legal pages

- Terms of Service, Privacy Policy and Cookie Policy are built in: open them from the footer, or at `#terms`, `#privacy` and `#cookies`.
- New learners must tick "I'm 13 or older and I agree…" before creating an account, including with Google. Existing learners are asked to accept once when they next sign in, and again whenever the terms change. First-time visitors see a short cookie notice.
- Add a contact email in **Owner panel › Legal**. Until you do, the policies point people to the YouTube channel.
- These documents were written to match how Illuminate works, but they aren't legal advice. Have a lawyer review them, especially before you start charging.

## SAT Prep, labs and solutions

- **SAT Prep (Pro):** 8 sections and 5,824 lessons covering the digital SAT's Reading and Writing and Math domains. Also includes quick drills and half-length and full-length practice tests: adaptive modules, timers, review screens, a reference sheet and a 400–1600 score estimate.
- **ACT Prep (Pro):** 16 sections and about 5,850 lessons for the enhanced ACT: English (Conventions of Standard English, Production of Writing, Knowledge of Language), Math (Number and Quantity, Algebra, Functions, Geometry, Statistics and Probability, Integrating Essential Skills, Challenge Problems), Reading (Key Ideas and Details, Craft and Structure, Integration of Knowledge and Ideas) and optional Science (Interpretation of Data, Scientific Investigation, Evaluation of Models). Every unit has a teaching lesson. Includes quick drills plus full-length tests (English 50 questions/35 min, Math 45/50 min, Reading 36/40 min, optional Science 40/40 min) and half-length tests, with timers, mark-for-review, a break after Math, and estimated 1–36 section scores, a Composite (the rounded average of English, Math and Reading) and a STEM score. All passages and questions are original; score estimates are unofficial. Reading has 11 passages (99 questions), and practice tests rotate in passages the learner hasn't seen recently. Math questions get harder toward the end of a test, as on the real ACT.
- **ACT essay practice (Pro):** six original prompts in the ACT Writing format (an issue and three perspectives), a 40-minute timer, and a self-check on ACT's four domains (Ideas and Analysis, Development and Support, Organization, Language Use and Conventions), giving 2–12 domain scores and a 2–12 Writing score. If Watt's AI is on (or the learner added their own key), "Ask Watt to score it" adds practice scores and feedback. Essays themselves aren't saved to the account, only the scores.
- **SAT or ACT? (free):** a 20-minute check on the SAT and ACT pages: 10 ACT-style and 8 SAT-style timed questions plus 4 quick preference questions, ending with a recommendation and the reasons.
- **Study plans (Pro):** on the SAT and ACT pages, learners enter a test date and target score and get a week-by-week plan built from their weakest areas (from their latest practice test, or course progress if they haven't taken one). Reminder emails mention the current week's focus.
- **Science labs:** 11 virtual labs, opened from the matching science sections on the Learn page.
- **Step-by-step solutions:** every generated problem has worked steps. Pro learners can also ask for a similar problem.

## Deleting accounts

Learners can delete their account from **Profile › Delete account**. They confirm with their password (or Google) and by typing DELETE. This erases the account on the device, and once cloud accounts are on, also deletes their sign-in and saved data in Firebase. Deleting an account doesn't cancel a PayPal subscription, and the confirmation tells Pro members to cancel it in PayPal.


## Safety: names, blocking and reports

- **Name filter:** display names and class names are checked for swear words, slurs, links, emails and phone numbers (including tricks like `5h1t`). Real names that happen to contain a flagged word, like Dickens or Hancock, are allowed.
- **Block:** tap any learner › **Block**. They disappear from your friends list and leagues, and their follows and high fives are ignored. Unblock from Profile.
- **Report a learner:** tap any learner › **Report**.
- **Report a question:** after answering, tap **Report** on the feedback bar (or **Report this question** in the SAT test review).
- **Reading reports:** owner panel › **Reports**. To see reports from every device, save your admin email there, sign in to Illuminate with that email in the same browser, and publish the updated rules. **Resolve** deletes a report.

## Smarter practice

- **Adaptive difficulty:** Illuminate tracks how you do on each skill. Questions on skills you've mastered get harder (up to level 4); skills you're struggling with get easier until you've got them.
- **Spaced review:** missed questions come back in Practice › Mistakes on a schedule: in 10 minutes, then after 1, 3, 7 and 14 days. Get one right at every step and it's retired. Get it wrong and it starts over.

## Try before signing up

The landing page has **Just looking? Try a lesson, no account needed**. Guests can open Learn, Courses and Practice. Anything else asks them to make a free account, and so does finishing their first lesson (then every third one). When a guest signs up, their lessons and XP move into the new account.

## Parent view

- **Teen:** Profile › **Parent access** › Create a parent code (like `PAR-7KQM-2XHD-9WTF`). Make a new code or turn it off anytime. The old code stops working right away.
- **Parent:** in their own Illuminate account, open **Classes › Parents**, paste the code, and see the teen's streak, XP, lessons, sections, certificates and SAT scores. It never shows email, friends or messages.
- Needs cloud accounts and the updated rules.

## Spanish site language

The **EN / ES** switch at the top of the landing page (and **Profile › Site language**) shows menus, buttons and headings in Spanish. Lessons stay in English, since they teach English-language courses. To translate more text, add lines to the `ES` list in `app.js` (search for `const ES=`).

## Sharing and search (SEO)

- Links shared in texts and on social media show a title, a description and `og-image.png`.
- After uploading, add the site to [Google Search Console](https://search.google.com/search-console) (URL prefix: `https://illuminate-with-watt.github.io/illuminate/`) and submit `sitemap.xml`.
- When you buy a domain, change `illuminate-with-watt.github.io/illuminate/` in `index.html`, `robots.txt` and `sitemap.xml` to the new address.

## Faster loading

The site is now split into `index.html` (about 20 KB), `app.js` and `app.css`, so the page appears quickly and browsers keep the big files cached. Each update changes the `?v=` code after `app.js` and `app.css` in `index.html`, so visitors always get the newest version. **Upload all three together.**

## Automatic checks

Every time you upload changes, GitHub runs `tests/check.js` (see the **Actions** tab). It checks `app.js` and `sw.js` for errors, checks that the JSON files are valid, and creates about 40,000 practice questions to make sure every answer is one of the choices. A red ✗ means something broke, so you'd know before learners do. You can run it yourself with `node tests/check.js`.

Note: the `.github` folder starts with a dot. On GitHub, use **Add file › Create new file** and type `.github/workflows/check.yml` as the name, then paste the contents. Do the same for `tests/check.js`.

## Adding the hidden .github folder (needed for emails and automatic checks)

Mac and web uploads skip folders that start with a dot, so the `.github` folder may be missing from your repo. Check: your repo's **Actions** tab should list "Check Illuminate", "Send Illuminate emails" and "Use my address". If it only shows "pages-build-deployment", add the files by hand:

1. In your repo on GitHub, click **Add file › Create new file**.
2. In the name box, type the full path, including the folders, for example `.github/workflows/check.yml`. Typing each `/` creates a folder.
3. Paste that file's contents and click **Commit changes**.
4. Repeat for each file:
   - `.github/workflows/check.yml`
   - `.github/workflows/emails.yml`
   - `.github/workflows/domain.yml`
   - `.github/scripts/send-emails.js`
   - `.github/scripts/set-domain.js`
5. Also make sure `tests/check.js` is up to date (upload the latest copy).

The automatic checks start on your next commit. The emails start once you add the three secrets below.

## Email reminders and weekly reports

Learners turn these on in **Profile › Email reminders**. They can get a streak reminder around 6 PM their time (only on days they haven't practiced, and only if they've practiced in the last week), and a weekly report on Sunday evening. They can also add a parent's email: the parent gets one email asking to confirm, and nothing else unless they click it. Every email has a one-click unsubscribe link.

GitHub sends the emails for free, every hour, using `.github/workflows/emails.yml`. Until you add the three secrets below, that workflow does nothing.

**1. Make a Gmail account for sending** (for example `illuminate.learning.app@gmail.com`). Turn on 2-Step Verification (Google Account › Security), then create an **App password** (Google Account › Security › App passwords, name it "Illuminate"). Copy the 16-letter password. Gmail can send about 500 emails a day, which is plenty to start.

**2. Get a Firebase key for the sender.** Firebase › ⚙ Project settings › **Service accounts** › **Generate new private key**. A `.json` file downloads. This key can read and change your whole database, so **never upload it to the repo or share it.** It only goes into GitHub's secret storage.

**3. Add 3 secrets on GitHub:** your repo › **Settings › Secrets and variables › Actions › New repository secret**:

| Name | Value |
|---|---|
| `FIREBASE_SERVICE_ACCOUNT` | Open the downloaded `.json` file in a text editor and paste **all** of it |
| `MAIL_USER` | The Gmail address from step 1 |
| `MAIL_PASS` | The 16-letter app password from step 1 |

**4. Test it:** repo › **Actions › Send Illuminate emails › Run workflow**. The log ends with "Checked N learner(s), sent N email(s)." Then delete the `.json` file from your computer, or keep it somewhere private.

Notes: GitHub pauses scheduled workflows in a repo with no activity for 60 days. If that happens, open Actions and click **Enable workflow**. Also publish the updated Firestore rules (above) so learners can save their email settings.

## Practice exams (Pro)

Practice › **Practice exams**: 40 questions in 60 minutes for Biology, Chemistry, Physics, Environmental Science, Human Body Systems, Precalculus, Calculus, Statistics, English Language, English Literature and Spanish Language & Culture. Learners get an estimated score from 1 to 5, results by skill, and a full review where they can save or report any question. These are unofficial practice, not real AP® exams.

## Flashcards

After any question, **☆ Save** adds it to the learner's flashcards (Practice › My flashcards). Cards come back after 1, 3, 7, 14 and 30 days, and learners can add their own notes.

## Sharing

Learners can share a streak image (Profile), an exam result, or a certificate. On phones this opens the normal share sheet; on computers the image downloads with a caption to copy. Every image shows the site's address.

## Insights (owner panel)

Owner panel › **Insights** shows the skills learners miss most and the sections where lessons are left early. The counts are anonymous (no names or accounts). Use it with **Reports** to decide what to fix first.

## More site languages

The language menu (top of the landing page, and Profile › Site language) now has English, Español, हिन्दी (Hindi), 中文 (Chinese) and Tiếng Việt (Vietnamese). Menus, buttons and headings change; lessons stay in English. The translations are a good start, but it's worth asking a native speaker of each language to check them. To fix or add a phrase, search `app.js` for `const T3=` (Hindi, Chinese, Vietnamese) or `const ES=` (Spanish).

## Your own domain and email

**Domain.** Buy one from a registrar such as Cloudflare, Porkbun or Namecheap (often about $10–15 a year for a .com; check current prices). Then:
1. At your registrar, add the DNS records from "Custom domain" above.
2. On GitHub: **Actions › Use my address › Run workflow**, type your domain (like `learnilluminate.com`). This updates the links in `index.html`, `robots.txt` and `sitemap.xml`. Only if you're still on GitHub Pages, set **Still hosting on GitHub Pages** to `yes` so it adds a `CNAME` file (Cloudflare doesn't need one).
3. On GitHub Pages: repo **Settings › Pages**, check your domain appears, wait for the certificate, then tick **Enforce HTTPS**. On Cloudflare this happens automatically.
4. Firebase › Authentication › Settings › **Authorized domains**: add your domain.
5. Google Search Console: add the new address and submit `sitemap.xml` again.

**Email like hello@yourdomain.com.** Cloudflare Email Routing (free if your domain uses Cloudflare) or ImprovMX (free plan) can forward `hello@yourdomain.com` to your personal inbox. After it works, put that address in Owner panel › **Legal** as the contact email, so it shows in the Terms and Privacy Policy.

## Progress on every device

Signed-in learners' progress is saved to their account and follows them to any device: XP, streaks, lessons and sections, mistakes, flashcards, practice exam scores, certificates, SAT tests, labs, friends, blocked learners, parent codes, email settings, Pro, and their theme and site language.

- **Using two devices at once:** each save combines the changes from both devices instead of overwriting. XP and lessons from both are added up, new flashcards from both are kept, and something removed on one device stays removed.
- **Coming back to a tab:** when a learner returns to Illuminate (or every 10 minutes while it's open), it picks up progress made on their other devices.
- **When it saves:** a short while after each change, when a lesson, exam or lab ends, and when the learner leaves or hides the tab. During a lesson it waits until the lesson ends, to save database use.
- **Offline:** changes are kept on the device and saved to the account when it's back online.
- **Big accounts:** progress is compressed automatically to fit Firestore's 1 MB limit per account.
- **Not synced, on purpose:** a learner's own AI key (it stays on the device for safety), and the cookie notice choice (asked once per browser).

## Watercolor icons

Every emoji on the site has been replaced with hand-painted-style watercolor icons that match Watt (stars, checks, hearts, flames and more). Emails use the Illuminate icon instead of emojis, since email apps can't show these icons.

## Teaching lessons and course quality

**Teaching lessons.** Every course and every unit now has an optional teaching lesson:
- **Course guide**: the button next to the course name on the Learn page. It gives an overview of the course and lists every unit in order, each with a **Teach me** button.
- **Unit lessons**: the book button on each unit. They are also offered automatically before the first lesson of a new unit ("Teach me first" or "Skip to practice"). Learners can turn the offer off in **Profile › Offer teaching lessons**.
- **Review the lesson**: appears after a wrong answer in regular lessons.

Each teaching lesson has: why it matters → short explanation pages (with formulas and key terms) → a **worked example** revealed step by step (made fresh each time, using the same checked steps as practice questions) → **common mistakes** → a **quick check** with feedback → a summary. A read-aloud button reads each page. Finishing a lesson earns 10 XP the first time.

**Fuller courses.** Each course now follows a unit-by-unit outline (about 6 units per course, up from about 3), with about 120 new units across science, engineering, medical, Spanish, English and math. Human Body Systems shares its units with Anatomy & Physiology.

**More variety.** The question types that repeated most were rebuilt. For example, out of 400 sample questions: blood pressure went from 8 different questions to 360, Punnett squares from 7 to 33, and polygons from 8 to 46. SAT Reading & Writing gained about 50 new questions.

**New question types:** put steps in order, select all that apply, plot a point on a grid (with typed coordinates for keyboard and screen-reader users), short written answers (learners compare with a model answer and its key points; Watt can give feedback if AI is on), and Spanish speaking practice (in browsers that support speech recognition; "I can’t speak right now" switches to a listening question).

**Feedback for each wrong answer.** Many questions now explain why a specific wrong choice is wrong ("Why not 'Chloroplasts'? Animal cells don’t have chloroplasts.").

**Self-adjusting difficulty.** Once the Insights counts reach 40 answers for a skill, questions on skills that most learners miss get a little easier, and skills almost nobody misses get a little harder. This combines with each learner's own adaptive difficulty.

**Mixed review.** From the third unit on, each lesson includes 1–2 "Quick review" questions from earlier units, favoring the learner's weakest skills.

**Real reading in English.** English units include short passages from public-domain works (published before 1929) and U.S. presidential speeches: Dickens, Austen, Twain, Poe, Shelley, Douglass, Dunbar, Dickinson, Hughes, Shakespeare, Wells, Forster, Chopin, Gilman, Emerson, Thoreau, Lincoln, Roosevelt and Kennedy.

**Checks.** `tests/check.js` now also checks the new question types, confirms every skill has a teaching lesson and every course has an overview, and runs every question generator hundreds of times. Medical and first-aid content follows American Heart Association and Red Cross guidance and is marked as learning material, not certification. Please still have the science teacher, nurse and SAT tutor review the new units (see the review checklist).

## Database use (staying on the free plan)

Firebase's free Spark plan allows 50,000 reads, 20,000 writes and 20,000 deletes a day, and 1 GB of storage. The counts reset around midnight Pacific time. Illuminate is built to use as little as possible:

- Progress is saved once at the end of a lesson (not after every answer), plus when a learner leaves the tab.
- Profiles, class progress, parent view and email settings are only written when something actually changed.
- Answer statistics are sent in batches of 30 answers, or when the learner leaves.
- Other devices are checked at most every 10 minutes while the page is open, and when a learner comes back to it.
- Class details are cached for 30 minutes.

In a test, 40 answers across 4 lessons went from 45 reads and 52 writes to 14 reads and 11 writes. That's roughly 20 writes for a typical 20-minute session, so the free plan should cover about **1,000 learner sessions a day** (writes run out first).

**If the daily limit is reached**, nothing is lost: progress stays on each learner's device, Illuminate shows a short note that cloud saving is paused until about midnight Pacific, and it syncs automatically afterward. Sign-in still works.

**Keep an eye on it:** Firebase console › Firestore Database › **Usage** shows reads and writes per day. If you're regularly above about half the limits, it's time to consider the Blaze plan (pay as you go; the same free amounts are included every day, and you can set a budget alert under Google Cloud › Billing › Budgets).
