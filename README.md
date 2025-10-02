# The Latest News Today

A lightweight static news site built with HTML, CSS, and JavaScript. Perfect for GitHub Pages and ready for Adsterra ads.

## Features
- Category filters (Business, Technology, Sports, etc.)
- Search box for headlines
- Responsive grid design
- Uses [NewsAPI](https://newsapi.org/) for live headlines (requires free API key)

## Setup
1. Clone or fork this repo.
2. Replace `NEWSAPI_KEY` in `script.js` with your own from [newsapi.org](https://newsapi.org/).
3. (Optional) Set `COUNTRY` in `script.js` to `ph` for Philippines or another ISO country code.

## Deploy to GitHub Pages
1. Create a GitHub repository and upload these files (`index.html`, `styles.css`, `script.js`, `README.md`).
2. Go to **Settings → Pages**.
3. Under **Source**, select the branch (e.g. `main`) and root folder.
4. Save — your site will be live at `https://<username>.github.io/<repo-name>/`.

## Adding Adsterra
1. Get your Adsterra ad code from your dashboard.
2. Paste the script snippet right before the closing `</body>` tag in `index.html` where the placeholder comment is.

## License
MIT