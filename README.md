# ConCERT Cambodia — Modern Static Website

A modernized, responsive static website for **ConCERT Cambodia** (*Connecting Communities, Environment & Responsible Tourism*), a Cambodian NGO (Reg. No. `2032 សជណ`) based in Siem Reap, Cambodia.

## Features

- **24 Complete Pages**: Preserves all original content across Home, What We Do, How to Help, Local Businesses, Useful Information, Responsible Volunteering, About Us, and Treak Creations.
- **Responsive Modern Design**: Clean editorial layout using `Fraunces` and `Plus Jakarta Sans` typography, mobile navigation drawer, and sticky glassmorphic header.
- **Dark Mode Switcher**: Built-in light/dark theme toggle in the header with `localStorage` persistence (`concert-theme`) and automatic `prefers-color-scheme` detection.
- **Financial Transparency**: Dedicated card grid on `about-us/our-accounts/` linking to published annual accounts PDFs (2011–2025).
- **Zero Build Step**: Pure HTML, CSS, and vanilla JavaScript — ready for direct hosting on GitHub Pages (`.nojekyll` included).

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
