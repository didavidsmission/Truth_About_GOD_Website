# Stories of Grace — Gospel Story Website

A responsive, static website built with HTML, CSS and JavaScript. It is designed to be easy to publish on Vercel and easy to expand with more stories.

## Files
- `index.html` — page structure and landing page
- `styles.css` — visual design and responsive layout
- `stories.js` — story content (add future stories here)
- `app.js` — sidebar navigation and story rendering

## Preview on your computer
1. Extract this ZIP file.
2. Open the extracted `gospel-stories-website` folder in VS Code.
3. In VS Code, open `index.html`.
4. If you have the Live Server extension, right-click `index.html` and choose **Open with Live Server**. Otherwise, you can double-click `index.html` to open it in a browser.

## Add another story later
Open `stories.js` and add another object inside the `GOSPEL_STORIES` array. Give it a unique `id`, a `title`, an `intro`, and a `chapters` array. Each chapter can have a `title`, `short`, `paragraphs`, `verse`, and `reference`. You can optionally add a YouTube URL in `youtubeUrl`, beginning with `https://www.youtube.com/` or `https://youtu.be/`.

## Publish on Vercel
1. Create/sign in to GitHub at https://github.com/.
2. Create a new repository, for example `stories-of-grace`.
3. Upload the four website files (`index.html`, `styles.css`, `stories.js`, `app.js`) to the repository. You may also upload this README.
4. Create/sign in to Vercel at https://vercel.com/ using GitHub.
5. Choose **Add New → Project**, import `stories-of-grace`, and deploy.
6. Vercel will provide a public URL ending in `.vercel.app`.

This is a static website. In Vercel, the framework preset can be **Other**; no build command or output directory is required.

## QR code
After deployment, copy the full public Vercel URL. Open https://www.qrcode-monkey.com/, choose URL, paste the link, create the QR code, and download it. Test it with a phone before printing.

## Before publishing
- Confirm the contact email. The address supplied for the footer was `didavidsmission@gmailcom`; it appears exactly as supplied, but it looks like it may be missing a dot before `com`. If the intended address is `didavidsmission@gmail.com`, update it in `index.html` in both the `mailto:` link and visible email text.
- Add a YouTube URL to `youtubeUrl` in `stories.js` if you want a video link displayed. Leave it empty to hide the video link.
- Review all Bible wording and references to ensure they match the translation and teaching you want to use.
