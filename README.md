# Illuminate

Interactive lessons for high school engineering, medical, science, math, Spanish and English courses, guided by Watt.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: landing page, app, lessons, Watt, Pro, owner panel |
| `founder.jpg` | Photo for the Meet the founder section |
| `settings.json` | PayPal, Google sign-in and GitHub settings, edited from the owner panel |
| `promo.json` | The live promo code (stored only as a salted hash) |
| `favicon.svg` | Lightbulb icon |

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

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /learners/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

5. Paste `apiKey`, `authDomain`, `projectId` and `appId` into **Owner panel → Accounts & sync**, save, and publish `settings.json`.

How it behaves once it's on:

- New accounts need an email address (or Google).
- Progress saves to the account about a second after each change, and right away when the tab is closed.
- If two devices disagree, the newer copy in the cloud wins, so an old device never overwrites newer progress.
- Accounts that were created before Firebase was connected move to the cloud the first time their owner signs in.
- Each learner can only read and write their own data. The Firebase values are public by design; the rules above are what protect the data.

## Free trial and promo codes (once per person)

- **7-day free trial:** learners start it from the Pro page, the pricing section, or any Pro feature. It needs no payment details and simply ends after 7 days.
- **Promo codes:** each code works once per person. Saving a new code in Owner panel › Promo code turns the old one off right away.
- With cloud accounts on, using a trial or a code is recorded against the learner's email in a `claims` list in Firestore. Learners can create that record but never change or delete it, so resetting or deleting an account doesn't make the trial or code usable again. Learners must verify their email first (Google accounts are already verified), so a made-up address can't be used to claim again.
- **Update your Firestore rules** (Firebase › Firestore Database › Rules) to the version below, then click Publish. Without the new `claims` rules, the once-per-person check only works on each device.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /learners/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // Free trials and promo codes: one record per email.
    // Learners can create their own record but never change or delete it.
    match /claims/{claimId} {
      function ownEmail() {
        return request.auth != null && request.auth.token.email != null
          && claimId.split(':')[0] == request.auth.token.email.lower();
      }
      allow get: if ownEmail();
      allow create: if ownEmail() && request.auth.token.email_verified == true
        && request.resource.data.uid == request.auth.uid;
    }
  }
}
```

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
- **Science labs:** 11 virtual labs, opened from the matching science sections on the Learn page.
- **Step-by-step solutions:** every generated problem has worked steps. Pro learners can also ask for a similar problem.

## Deleting accounts

Learners can delete their account from **Profile › Delete account**. They confirm with their password (or Google) and by typing DELETE. This erases the account on the device, and once cloud accounts are on, also deletes their sign-in and saved data in Firebase. Deleting an account doesn't cancel a PayPal subscription, and the confirmation tells Pro members to cancel it in PayPal.

## Limits of a static site

Once cloud accounts are connected, each learner's progress, friends list, Pro status and certificates follow their account. Finding friends by code and Pro Family membership still only work between accounts on the same device. Payments are safe because PayPal handles them, but a technical visitor could unlock Pro features by editing their own browser storage. Verifying PayPal subscriptions with a server-side webhook would close that gap. League rivals and suggested friends are simulated, and the page says so.
