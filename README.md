# St. Joseph’s Anglican Church, Mowe

Website for St. Joseph’s Anglican Church, Mowe, Ogun State (Diocese of Egba West).
A fast, fully responsive static site (plain HTML, CSS and JavaScript) with a built-in **Admin panel**
so the church can update it without touching code. No build step, no server, no database.

## Project structure

```
index.html            the website (Home, About, I'm New, Services, Ministries, Building Project, Media, Give, Contact)
css/styles.css        design and layout
404.html, robots.txt, site.webmanifest   error page, search-engine rules, app icon settings
js/main.js            page navigation, content loading, prayer form, photo viewer
data/content.json     ALL editable content (times, contacts, announcements, events, sermons, photos, progress)
admin/                the Admin panel (open /admin/ on your live site)
assets/img/           logos, Vicar photo, proposed church design
assets/gallery/       building site photos
assets/video/         site update video and poster
render.yaml           Render deployment settings
```

## 1. Using the Admin panel

Open `https://YOUR-SITE.onrender.com/admin/` and sign in with the church's GitHub repository and an access token.
Everything saved there is written to `data/content.json` in your repository, and Render republishes the site automatically (about a minute).

**What the admin can change:** Sunday and midweek times, venue, address, phone, WhatsApp, email, social links,
bank details, the church history timeline, the Vicar profile, announcements (pin the important ones), events (past events hide themselves), sermons with YouTube/audio links, church and welfare bank accounts,
ministries (leaders and meeting times), a Google Maps link, photo gallery uploads, building progress (percentage and stages), the Vicar's message and the parish history.

### One-time token setup (about 2 minutes)

1. Sign in to GitHub, open **Settings, Developer settings, Personal access tokens, Fine-grained tokens**.
2. Click **Generate new token**. Set an expiry (for example 1 year).
3. Under **Repository access** choose **Only select repositories** and pick this website's repository.
4. Under **Repository permissions** set **Contents** to **Read and write**. Leave everything else as it is.
5. Generate the token, copy it, and paste it into the admin sign-in page. Tick "Keep me signed in" on a trusted device.

**Security:** the token is the key to the admin. Only the people who should edit the site should have it.
It is stored only in that person's browser. If it is lost or shared, delete it in GitHub and create a new one.
The `/admin/` page is public but does nothing without a valid token, and it is hidden from search engines.

There is also a **Demo mode** on the sign-in page to practise without publishing anything.

## 2. Run it on your computer

```bash
python3 -m http.server 8000
# then open http://localhost:8000 (site) and http://localhost:8000/admin/ (admin)
```

## 3. Put it on GitHub

```bash
git init
git add .
git commit -m "St. Joseph’s Anglican Church website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 4. Deploy on Render (free Static Site)

1. At https://render.com click **New +**, then **Static Site**, and connect the GitHub repository.
2. **Build Command:** leave empty (or `echo "no build"`). **Publish Directory:** `.`
3. Click **Create Static Site**. Every change pushed to `main`, including each admin Publish, redeploys the site.

A custom domain can be added later under **Settings, Custom Domains**.

## Editing without the admin

You can also edit `data/content.json` directly on GitHub (pencil icon). Keep the structure the same.

## Notes

- Pages use hash links (`#about`, `#building`), so no server rules are needed.
- Photos uploaded in the admin are resized to 1600px and saved to `assets/gallery/`.
- Fonts load from Google Fonts. Everything else is in this repository.
- The video (`assets/video/site-update.mp4`) is about 14 MB. GitHub accepts files under 100 MB.

## Launch checklist

1. **Fill in the real details** in the admin: service times, venue and address, phone, WhatsApp, email, bank details (Contact & Giving), Vicar's message and parish history (Vicar & History).
2. **Maps:** in Google Maps search the venue, click Share, then Embed a map, and paste the code into the admin (Contact & Giving, "Google Maps embed link"). The Get directions button works from the address alone.
3. **Photos:** add congregation, choir and event photos in the admin (Photo Gallery). Remove the sample date text from captions if needed.
4. **Check the building timeline** (Building Project) matches the real progress.
5. **Custom domain** (optional): Render, Settings, Custom Domains. After that, open `index.html` and change the `og:image` line to the full address, for example `https://yourdomain.org/assets/img/proposed-church.jpg`, so links look good when shared on WhatsApp and Facebook.
6. **Tell Google:** add the live address in Google Search Console so the church shows up in search.
7. Keep the admin token private and set a calendar reminder before it expires.
