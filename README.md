# Barakath Mobile Shop

A responsive static storefront built with HTML, CSS and vanilla JavaScript. It can be hosted directly from a GitHub Pages repository.

## Project structure

- `index.html` contains the page sections, accessible navigation, product categories, FAQs and enquiry form.
- `css/styles.css` defines the colour and type tokens in `:root`, reusable components and responsive layouts.
- `js/main.js` controls the mobile menu, product category filters, enquiry form and dynamic footer year.
- `assets/favicon.svg` is the lightweight site icon.

## Before publishing

1. Set `shopEmail` near the top of `js/main.js` to the shop's real email address. The enquiry form opens the visitor's email app; it does not store or transmit submissions to a server.
2. Add verified shop details such as phone number, address, opening hours, real inventory and current prices where appropriate. The current catalog describes product categories and does not promise stock or prices.
3. Review the wording and visual identity against the shop's actual services and policies.

## GitHub Pages

1. Push these files to the branch you want to publish.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the branch and `/ (root)` folder, then save.
4. GitHub Pages will provide the published site URL when deployment completes.

All asset references are relative, so the site also works when published from a GitHub project subpath. Google Fonts are optional; the CSS includes local system font fallbacks.
