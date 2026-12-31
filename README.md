# Easy Gadgets

A minimalist static e-commerce storefront built with React, Vite, Tailwind CSS, and Lucide React, pre-configured for **GitHub Pages** deployment at `/easy-gadgets/`.

## Features

- **Editorial Storefront Homepage**: Split hero, 6 curated categories, featured products grid, promotional banner, value pillars, customer testimonials, and validated newsletter subscription.
- **Shop Catalog (`/shop`)**: Live search by product name, interactive category filters, maximum price slider, sorting (featured, price low/high, alphabetical), URL-synced filters, and empty state.
- **Product Details (`/product/:slug`)**: Large product gallery, finish selector, INR (`₹`) pricing and discount savings, quantity controls, highlights, technical specifications table, and related products.
- **Client-Side Shopping Cart (`/cart` + Slide-over Drawer)**: Persistent `localStorage` cart with quantity steppers, remove/clear actions, automatic subtotal/total calculations, and complimentary shipping threshold tracker (`₹2,999`).
- **Quick View Modal**: Inspect details, select a finish, and add to cart without leaving the catalog grid.
- **About & Contact Pages**: Brand story and validated contact form with transparent static-site notices (no backend or fake payment processing).

## Editing the Product Catalog

All products, categories, pricing (in INR), ratings, specifications, and testimonials live in a single file:

```
src/data/products.ts
```

Product images are ES-imported from `src/assets/images/` so Vite automatically bundles them with the right base path on both local development and GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

To verify the exact GitHub Pages production bundle locally:

```bash
npm run build:gh-pages
npm run preview
```

## Deploying to GitHub Pages

1. **Create a repository** on GitHub named `easy-gadgets`.
   *(If you choose a different repository name, update `basePath` in `vite.config.ts` from `'/easy-gadgets/'` to `'/<your-repo-name>/'`.)*

2. **Push this project** to the `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Easy Gadgets storefront"
   git branch -M main
   git remote add origin https://github.com/<your-username>/easy-gadgets.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, choose **GitHub Actions**.

4. **Automatic Deployment**:
   - The included workflow (`.github/workflows/deploy.yml`) builds the site with `GITHUB_PAGES=true` and publishes `./dist` automatically on every push to `main`.
   - Your storefront will be live at:
     `https://<your-username>.github.io/easy-gadgets/`

## Routing Note

The app uses `HashRouter` from `react-router-dom`, ensuring deep links (`/shop`, `/product/...`, `/cart`) and direct browser refreshes work reliably on GitHub Pages without 404 errors.

## Connecting Live Services Later

- **Contact Form (`src/pages/Contact.tsx`)**: Connect the form submission handler to a static form provider such as Formspree or Web3Forms.
- **Newsletter (`src/pages/Home.tsx`)**: Connect to Mailchimp, Buttondown, or ConvertKit.
- **Payments/Checkout (`src/pages/Cart.tsx`)**: Integrate Razorpay, Stripe Checkout, or a headless commerce backend when ready to accept live orders.
