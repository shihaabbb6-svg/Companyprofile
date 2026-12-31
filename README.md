# Home & Garden – Company Profile

Static HTML, CSS and JavaScript. No build step, server-side code or API key is required.
All 67 spreads and all original photo assets are included. The images are loaded as you navigate, and the PDF print button loads all pages before printing.

## Publish with GitHub Pages

1. Extract this ZIP file. Create a new repository on GitHub, for example `hg-company-profile`. If you use an existing repository, avoid replacing unrelated website files.
2. Upload **the contents** of the extracted folder, including `index.html`, `styles.css`, `app.js`, and the entire `assets` directory. Keep all file names and folder locations unchanged.
3. Commit the files to the `main` branch.
4. Open the repository's **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then choose `main` and `/ (root)`. Save.
5. When the deployment completes, share the Pages URL displayed there (typically `https://YOUR-USERNAME.github.io/hg-company-profile/`).

Alternatively, use GitHub Desktop to add the files and push, or run these commands from the extracted folder with Git installed:

```bash
git init
git add .
git commit -m "Add Home and Garden company profile"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/hg-company-profile.git
git push -u origin main
```

GitHub Pages is normally publicly accessible. Confirm that the catalogue's content, employee photographs, and fonts are approved for public sharing before publishing.

For local preview, open `index.html` in a browser, or start a static local server using `python -m http.server 8000` and visit `http://localhost:8000/`.

Files:
- `index.html` — catalogue structure and bilingual text
- `styles.css` — catalogue layout
- `app.js` — navigation, fullscreen and PDF print
- `assets/images/` — original embedded images, extracted without re-encoding
- `assets/fonts/` — original embedded fonts

For PDF, use the catalogue's **Save as PDF** button, then select Save as PDF in the browser print dialog. Disable headers and footers if your browser adds them.

## Temporary AI concept images

Four provisional images are explicitly identified on the catalogue itself, in English and Arabic, as **AI CONCEPT — Will be replaced with an actual photograph.** This notice also appears in the exported PDF, and on narrow phone screens a larger reading notice appears above these spreads.

| Printed pages | Section | Temporary file |
| --- | --- | --- |
| 28–29 | Semi-Natural Green Walls | assets/images/spread-16-020.webp |
| 70–71 | The Pot & Fountain Studio (wide view) | assets/images/spread-37-048.webp |
| 70–71 | The Pot & Fountain Studio (detail) | assets/images/spread-37-049.webp |
| 72–73 | The Landscape Studio | assets/images/spread-38-050.webp |

Once the actual photographs are approved, replace the specified image files (use the same filenames or update the corresponding image sources in index.html), remove their associated concept-label elements, update their alt text, and remove data-ai-concept="true" from a spread once it contains no temporary AI images.

This package is the simple static catalogue, without a feedback/review feature, login, database, Firebase, or analytics. If you previously uploaded the review-enabled version, replace the site files and remove review.js and review-core.js from your repository.
