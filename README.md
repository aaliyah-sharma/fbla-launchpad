# FBLA Launchpad

FBLA Launchpad is a polished recruitment-platform prototype for South Brunswick FBLA. It includes:

- Home dashboard and booth mode
- MarkMatch personality quiz
- Personalized result and pathway
- Competition explorer
- Chapter impact dashboard
- Digital Make Your Mark Wall
- Event calendar interactions
- Join interest form
- Officer analytics dashboard
- PWA manifest and service worker

## Run It

Open `index.html` in a browser, or run a simple local server from this folder:

```powershell
python -m http.server 5173
```

Then open:

```text
http://localhost:5173
```

The app saves demo data in the browser with `localStorage`.

## How To Make It Open From A QR Code

This does not need to be downloaded from an app store. It should be a hosted web app.

1. Host this folder with Netlify, Vercel, GitHub Pages, or Firebase Hosting.
2. Copy the public website URL, such as `https://your-name.github.io/fbla-launchpad/`.
3. Make a QR code that points to that URL.
4. Put the QR code on the booth poster, handouts, or tablet screen.
5. When students scan it, FBLA Launchpad opens in their phone browser.
6. Replace localStorage with Firebase, Supabase, Airtable, or Google Forms if you want real officer follow-up data.
7. Connect event buttons to Google Calendar or Apple Calendar `.ics` downloads.
8. Add a password-protected Officer Dashboard if only officers should see analytics.

The fastest real version is: publish the files to Netlify, create a QR code for the Netlify URL, and connect the Join form to Google Forms or Airtable.
