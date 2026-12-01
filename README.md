# UrbanStep — Free E-commerce Learning Website

UrbanStep is a fictional sneaker shop built with HTML5, CSS3 and vanilla JavaScript. It is intended for learning frontend basics, GitHub, free static hosting and digital marketing concepts.

## Included pages

- `index.html` — homepage and featured products
- `shop.html` — product listing and price sorting
- `product.html` — product details selected by URL query string
- `cart.html` — shopping bag stored in browser localStorage; checkout/payment are not configured
- `about.html` — fictional brand story
- `contact.html` — contact form; requires a delivery endpoint before it can send messages
- `blog.html` — sample SEO-oriented articles
- `assets/style.css` — layout, typography, responsive design
- `assets/products.js` — fictional product catalogue
- `assets/script.js` — navigation, cart, sorting and form interactions
- `robots.txt` and `sitemap.xml` — starter SEO files

## Run locally

1. Extract the ZIP.
2. Open the `urbanstep-website` folder in Visual Studio Code.
3. Install the free **Live Server** extension (optional but convenient).
4. Right-click `index.html` and choose **Open with Live Server**.
5. Test the navigation, product pages, sorting, bag and contact form status.

You can also open `index.html` directly in a browser. A local server is recommended for a more realistic development workflow.

## Publish with GitHub Pages

1. Create/sign in to GitHub.
2. Create a public repository named `urbanstep`.
3. Upload the contents of this folder (not the ZIP file itself).
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**.
6. Select branch `main`, folder `/ (root)`, and save.
7. Wait for the Pages deployment to finish. Your address will look like `https://YOUR-USERNAME.github.io/urbanstep/`.

## Important: update the demo URL before SEO submission

Before publishing, replace `YOUR-USERNAME` in:
- canonical links in the HTML pages
- `robots.txt`
- `sitemap.xml`

Use your actual GitHub username. If you choose a different repository name, update `/urbanstep/` accordingly. The homepage canonical should end in `/urbanstep/`.

## Learning notes and limitations

- Product names, prices, brand claims and checkout are fictional.
- The bag uses browser `localStorage` on the visitor's device. Each visitor's bag is local to their browser and is not shared with you.
- Products and prices are fictional. There is no inventory, order processing, checkout or payment gateway.
- The contact form is not connected by default. To enable message delivery, configure a form-service endpoint in the `data-endpoint` attribute on the form in `contact.html`. The endpoint must accept a `POST` with `FormData` and allow requests from your website (CORS). Test delivery with a message before publishing, and update the form's privacy notice to match the provider and your data practices.
- Product photos and Google Fonts load from third-party services and require an internet connection. Replace them with appropriately licensed images before commercial use.
- No analytics or advertising trackers are installed by default. Add GA4, Google Tag Manager or Meta Pixel only after learning consent, privacy disclosures, event design and testing.
- GitHub Pages serves static files; it does not provide a database or server-side processing.
