# Thendral Organics

A responsive front-end product catalogue and shopping cart built with HTML, CSS and JavaScript for the JRBA Front-end Developer assessment.

## Live Links

- GitHub repository: https://github.com/Selvakumar-CSE/412623104043
- Custom domain: https://thendral.shopping.com/
- GitHub Pages fallback: https://selvakumar-cse.github.io/412623104043/

The custom domain is configured in the repository as `thendral.shopping.com`. GitHub Pages must still be enabled in **Settings > Pages** using the `main` branch and `/ (root)` folder. The domain will work after its DNS CNAME record points to `Selvakumar-CSE.github.io` and GitHub finishes provisioning HTTPS.

## Features

- Displays 10 organic products from `data/products.json`
- Full-width product image area with no image cropping
- Category filters for All, Millets, Oils, Spices and Snacks
- Case-insensitive product search
- No-match message when no product satisfies the search
- Disabled controls for Kodo Millet and Coconut Oil
- Add-to-cart and deselect-product controls
- Cart item count and calculated cart total
- Responsive layouts for mobile, tablet and desktop
- Accessible labels, alt text, keyboard focus styles and ARIA filter states

## Project Structure

```text
Thendral_organics_1/
|-- index.html
|-- css/
|   `-- style.css
|-- js/
|   |-- app.js
|   `-- cart.js
|-- data/
|   `-- products.json
|-- submission/
|   |-- FE_412623104043_Demo.mp4
|   |-- lighthouse.report.html
|   |-- lighthouse-score.png
|   |-- responsive-mobile.png
|   |-- responsive-tablet.png
|   `-- responsive-desktop.png
|-- BUGS.md
|-- FE_412623104043_AI_Log.csv
|-- FE_412623104043_Report.md
|-- README.md
```

## Run Locally

Serve the project through a local HTTP server. Do not open `index.html` directly with a `file://` URL because `fetch("data/products.json")` requires HTTP.

### Using VS Code Live Server

1. Open this project folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Using Node.js

Run this command from the project folder:

```powershell
node -e "const http=require('http'),fs=require('fs'),path=require('path');const root=process.cwd();http.createServer((req,res)=>{let u=new URL(req.url,'http://127.0.0.1');let p=decodeURIComponent(u.pathname);if(p==='/'||p==='')p='/index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root))return res.writeHead(403).end();fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found')}const ext=path.extname(f);const type={'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json'}[ext]||'application/octet-stream';res.writeHead(200,{'Content-Type':type});res.end(d)})}).listen(5500,'127.0.0.1',()=>console.log('Server running at http://127.0.0.1:5500'))"
```

Open `http://127.0.0.1:5500`.

## Website Test Results

| Test | Result |
|---|---|
| Website loads locally | Passed |
| All 10 products appear | Passed |
| Oils category | 3 products |
| Search `millet` | 4 products |
| Snacks category + `MILLET` | 1 product |
| Search `paneer` | No-match message appears |
| Kodo Millet | Out of stock, button disabled |
| Coconut Oil | Out of stock, button disabled |
| Add Foxtail Millet | Cart becomes 1 item and ₹120.00 |
| Deselect Foxtail Millet | Cart becomes 0 items and ₹0.00 |

## Task 4 Git History

The repository includes the starter project commit and six separate `Fix:` commits for the seeded cart defects:

1. Strict comparison in `find()`
2. Quantity increment for an existing item
3. `splice(index, 1)` removes only one item
4. Guard for `findIndex()` returning `-1`
5. Correct loop boundary in `getCartTotal()`
6. Cart count uses the sum of item quantities

Verify the history with:

```powershell
git log --oneline
```

## Accessibility

A mobile Lighthouse accessibility audit was run with Lighthouse 13.8.0.

- Accessibility score: **100/100**
- Report: `submission/lighthouse.report.html`
- Screenshot: `submission/lighthouse-score.png`

## Submission Files

- Report: `FE_412623104043_Report.md`
- AI log: `FE_412623104043_AI_Log.csv`
- Bug verification: `BUGS.md`
- Demo: `submission/FE_412623104043_Demo.mp4`
- Responsive screenshots: `submission/responsive-mobile.png`, `submission/responsive-tablet.png`, `submission/responsive-desktop.png`

## Publish with GitHub Pages and the Custom Domain

1. Open https://github.com/Selvakumar-CSE/412623104043.
2. Select **Settings**.
3. Select **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose `main` and `/ (root)`.
6. Select **Save**.
7. Under **Custom domain**, enter `thendral.shopping.com` and save if GitHub does not populate it from the `CNAME` file.
8. At your DNS provider, create a CNAME record for host `thendral` pointing to `Selvakumar-CSE.github.io`.
9. After DNS verification and HTTPS provisioning, enable **Enforce HTTPS**.

Verify the custom domain after deployment:

`https://thendral.shopping.com/`

The GitHub Pages fallback remains:

`https://selvakumar-cse.github.io/412623104043/`
