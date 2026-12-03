# ConCERT Cambodia — Modern Static Website

A modernized, responsive static website for **ConCERT Cambodia** (*Connecting Communities, Environment & Responsible Tourism*), a Cambodian NGO (Reg. No. `2032 សជណ`) based in Siem Reap, Cambodia.

- **No database or WordPress required** — it is 100% pure HTML, CSS, JavaScript, images, and PDFs.
- **24 Complete Pages** + all annual financial account PDFs (2011–2025).
- **Light & Dark Mode** switcher in the top header.

---

## How to Replace Your Old Website (For Website Owners / Web Hosting)

If you use traditional web hosting (such as **cPanel**, **DirectAdmin**, **Plesk**, or **FileZilla / FTP**), follow these simple steps to safely replace the old website with this new one:

### Step 1: Download the New Website Files
1. On GitHub, click the green **`<> Code`** button at the top of the repository.
2. Click **Download ZIP** and save it to your computer.

### Step 2: Sign In to Your Web Hosting
1. Log in to your hosting account (for example, your **cPanel** or hosting dashboard).
2. Open **File Manager**.
3. Open your website's main folder — usually named **`public_html`** (sometimes `www` or `htdocs`).

### Step 3: Back Up Your Old Website First (Very Important!)
1. Inside `public_html`, click **Select All**.
2. Click **Compress** (or **Zip**) to create a backup file, e.g. `backup-old-site.zip`.
3. **Download** `backup-old-site.zip` to your computer so you have a safe copy.
4. Once your backup is safely downloaded, delete the old website files inside `public_html` *(or move them into a temporary folder)*.

### Step 4: Upload & Extract the New Website
1. Click **Upload** inside `public_html` and upload the new `.zip` file you downloaded in Step 1.
2. Right-click the uploaded `.zip` file and click **Extract**.
3. **Check the folder location**: Make sure **`index.html`**, **`assets/`**, **`about-us/`**, **`what-we-do/`**, etc. sit **directly inside `public_html/`**.
   - *Important:* If extracting created a subfolder like `public_html/concertcambodia.org-demo1-main/`, open that subfolder, **Select All**, and **Move** everything up into `public_html/`.
4. Delete the `.zip` file from `public_html` when finished to keep the server tidy.

### Step 5: Test Your Live Website
1. Open your domain in a browser (e.g. `https://concertcambodia.org`) and press **`Ctrl + F5`** (hard refresh).
2. Click through a few menu links, test the **Our accounts** PDF downloads, and try the **Dark / Light Mode** icon in the top-right header.

> **Need to undo?** If anything goes wrong, delete the new files from `public_html`, upload your `backup-old-site.zip`, and click **Extract** — your old site will be right back.

---

## Project Structure

```text
.
├── index.html                  # Homepage
├── assets/
│   ├── css/style.css           # Shared theme & responsive styles (light + dark mode)
│   ├── js/main.js              # Navigation & dark mode switcher
│   └── uploads/                # Site images, logo, favicons, and annual accounts PDFs
├── about-us/                   # About, Team, Information Centres, Child Protection, Accounts
├── what-we-do/                 # Overview, Volunteer Service, What We Do & Don't Do
├── how-to-help/                # Donate, Sponsor, Volunteer, Ecotours, Ambassador, Considerations
├── useful-information/         # Orphanages, Street Children, Responsible Tourism
├── local-businesses/
├── responsible-volunteering/
├── treak-creations/
└── .nojekyll                   # Bypass Jekyll processing on GitHub Pages
```

## Local Preview

Run any static HTTP server from the repository root:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

1. Push the `main` branch to GitHub:
   ```powershell
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
