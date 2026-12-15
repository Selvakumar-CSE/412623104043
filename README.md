# Thendral Organics

A responsive front-end product catalogue and shopping cart built with HTML, CSS and JavaScript for the JRBA Front-end Developer assessment.

## Live Links

- GitHub repository: https://github.com/Selvakumar-CSE/412623104043
- Live website: https://selvakumar-cse.github.io/412623104043/

GitHub Pages is published from the `main` branch and the `/ (root)` folder. The previously selected custom domain could not be resolved in DNS, so it was removed to restore the working GitHub Pages URL.

## Features

- Displays 10 organic products from `data/products.json`
- Full-width product image area with no image cropping
- Category filters for All, Millets, Oils, Spices and Snacks
- Case-insensitive product search
- No-match message when no product satisfies the search
- Disabled controls for Kodo Millet and Coconut Oil
- Add-to-cart controls with plus/minus quantity adjustment and remove action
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

## GitHub Pages Deployment

The website is already deployed using the `main` branch and `/ (root)` source. Its live address is:

`https://selvakumar-cse.github.io/412623104043/`

### Optional custom domain

Only use a custom domain that you own or are authorized to configure. In the repository's **Settings > Pages**, set the custom domain, then add the DNS record required by your provider and verify it in GitHub before enabling **Enforce HTTPS**. A subdomain CNAME normally points to `selvakumar-cse.github.io`. DNS records cannot be created from this repository.

