# Setting up Sports Massage Anatomy (for B3x)

Four jobs, in this order. Each one takes 5 to 15 minutes. Claude can't do these because they need B3x's own Google, IONOS and GitHub sign-ins.

Keep a note open (for example, Notes on the Mac) to paste values into as you go. None of them are passwords, except the key file in step 1.7.

## 1. Firebase (the app's home, sign-in and database)

**What and why:** Firebase hosts the app on the internet, handles sign-in, and stores accounts and feedback. The free Spark plan is enough.

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and sign in with B3x's Google account
2. Click **Create a project** (or **Add project**)
3. Type the name `sports-massage` and click **Continue**
4. If asked about Gemini, choose what you like and click **Continue**
5. Turn **Google Analytics for this project** off (we set up GA4 separately in step 3) and click **Create project**, then **Continue**

**Add the web app**

6. On the project's home page, click the **Web** icon (it looks like `</>`)
7. Type the nickname `Sports Massage Anatomy`, tick **Also set up Firebase Hosting**, and click **Register app**
8. Firebase shows a block of code with `firebaseConfig`. Copy these four values into your note: `apiKey`, `authDomain`, `projectId`, `appId`
9. Click **Next** through the remaining screens, then **Continue to console**

**Turn on sign-in**

10. In the left menu, click **Build**, then **Authentication**, then **Get started**
11. On the **Sign-in method** tab, click **Email/Password**. Turn on **Email/Password** and **Email link (passwordless sign-in)**, then click **Save**
12. Click **Add new provider**, choose **Google**, turn it on, pick B3x's email as the support email, and click **Save**

**Set the name people see on the Google sign-in screen**

Google shows a public name and a support email. The default is a number, and a personal email. Change both.

- Click the gear icon next to **Project Overview**, then **Project settings**
- Under **Public settings**, click the pencil next to **Public-facing name**, type `Sports Massage Anatomy` and click **Save**
- Click the dropdown next to **Support email**. If `hello@afterdarkdesigns.co.uk` is listed, choose it and click **Save**. If it isn't, stop and tell Claude: that address must be set up first

**Create the database**

13. In the left menu, click **Build**, then **Firestore Database**, then **Create database**
14. For location, choose **europe-west2 (London)**. This can't be changed later. Click **Next**
15. Choose **Start in production mode** and click **Create**
16. Open the **Rules** tab. Delete everything in the box
17. In GitHub, open the file `firestore.rules` in this repo, copy all of it, and paste it into the box
18. In the box, find `ADMIN_EMAIL_HERE` and replace it with B3x's own Google email address (keep the quote marks). This only happens in the console, never in GitHub
19. Click **Publish**

**Make the key GitHub needs to publish the app**

20. Click the gear icon next to **Project Overview**, then **Project settings**
21. Open the **Service accounts** tab and click **Generate new private key**, then **Generate key**
22. A `.json` file downloads. This one is secret: don't email it or put it in the repo. You'll paste it into GitHub in step 4

**Success looks like:** Authentication lists Email/Password and Google as Enabled, and Firestore shows the rules with today's date.

## 2. Domain and DNS (sports-massage.afterdarkdesigns.co.uk)

**What and why:** this points the web address at Firebase, so people can type it to reach the app.

1. In Firebase, click **Build**, then **Hosting**. If you see **Get started**, click it and then **Next** until it finishes
2. Click **Add custom domain**
3. Type `sports-massage.afterdarkdesigns.co.uk` and click **Continue**
4. Firebase shows one or more records (usually a **TXT** record and an **A** record). Leave this tab open
5. In a new tab, sign in to [IONOS](https://my.ionos.co.uk) and go to **Domains & SSL**
6. Click `afterdarkdesigns.co.uk`, then the **DNS** tab
7. Click **Add record** and choose the type Firebase shows (for example **TXT**)
8. In **Host name**, type `sports-massage`. In **Value** (or **Points to**), paste the value from Firebase. Click **Save**
9. Repeat steps 7 and 8 for every record Firebase shows
10. If IONOS already has an old A or AAAA record for `sports-massage`, delete it, or the address won't work
11. Back in Firebase, click **Verify** (or **Finish**)
12. In Firebase, go to **Build**, **Authentication**, **Settings**, **Authorised domains**, click **Add domain**, type `sports-massage.afterdarkdesigns.co.uk` and click **Add**. Without this, sign-in fails on the new address

**Success looks like:** Hosting shows the domain as **Connected**. The security certificate can take a few hours, so "Pending" for a while is normal.

## 3. Google Analytics (GA4)

**What and why:** this counts which parts of the app get used, but only for people who click "Yep, fine with me".

1. Go to [analytics.google.com](https://analytics.google.com) and sign in
2. Click **Admin** (the gear, bottom left), then **Create**, then **Property**
3. Name it `Sports Massage Anatomy`, choose **United Kingdom** and **British Pound**, and click **Next**
4. Answer the business questions however you like and click **Create**
5. Choose the platform **Web**
6. Type the website URL `sports-massage.afterdarkdesigns.co.uk` and the stream name `Sports Massage Anatomy`
7. Click the gear next to **Enhanced measurement**, open **Page views**, click **Show advanced settings**, and untick **Page changes based on browser history events**. The app already sends these itself, so this stops double counting. Click **Save**
8. Click **Create and continue** (or **Create stream**). If it shows set-up instructions, close them: the app is already set up
9. Copy the **Measurement ID** (it starts with `G-`) into your note
10. In **Admin**, under **Data collection and modification**, click **Data collection** and check that **Google signals data collection** is off

**Success looks like:** a web stream with a Measurement ID starting `G-`.

## 4. GitHub secret and variables

**What and why:** GitHub builds and publishes the app for you. These settings tell it which Firebase project to use and give it permission.

1. Open [the repo's Actions settings](https://github.com/bohobo101/sports-massage/settings/secrets/actions)
2. On the **Secrets** tab, click **New repository secret**
3. Name: `FIREBASE_SERVICE_ACCOUNT`. Secret: open the `.json` file from step 1.22 in TextEdit, select all, copy, and paste it here. Click **Add secret**
4. Open the **Variables** tab. For each row below, click **New repository variable**, type the name and value, and click **Add variable**

| Name | Value |
|------|-------|
| `FIREBASE_PROJECT_ID` | `projectId` from step 1.8 |
| `VITE_FIREBASE_PROJECT_ID` | the same `projectId` again |
| `VITE_FIREBASE_API_KEY` | `apiKey` from step 1.8 |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` from step 1.8 |
| `VITE_FIREBASE_APP_ID` | `appId` from step 1.8 |
| `VITE_GA_ID` | the `G-` Measurement ID from step 3.9 |
| `VITE_KOFI_URL` | `https://ko-fi.com/afterdarkdesigns` |
| `VITE_CONTACT_EMAIL` | the email address people can contact (it shows on the Privacy page) |

5. Move the `.json` key file from Downloads to the Bin, then empty the Bin

**Success looks like:** one secret and eight variables listed. The next push to the pull request builds a 7-day preview link, posted as a comment on the PR. Nothing goes live until B3x says "merge".

## When it's done
Tell Claude "Firebase is set up". Claude will check the preview link and the sign-in screens with B3x (cloud sessions can't sign in, so B3x checks those on a phone).
